const express = require('express');
const path = require('path');
const cors = require('cors');
const nodemailer = require('nodemailer');
const mysql = require('mysql2/promise');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Admin contact – order details sent here
const ADMIN_EMAIL = 'anushreekm9@gmail.com';

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// MySQL Connection Config
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

// Create Pool (initially without database to ensure we can create it)
let pool = mysql.createPool(dbConfig);

// Initialize Database
async function initDb() {
  try {
    // 1. Create DB if not exists
    const connection = await pool.getConnection();
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'customer_orders_db'}\``);
    connection.release();

    // 2. Reconnect with Database
    pool = mysql.createPool({ ...dbConfig, database: process.env.DB_NAME || 'customer_orders_db' });

    // 3. Ensure Tables Exist
    const schema = `
            CREATE TABLE IF NOT EXISTS customers (
                customer_id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(100) NOT NULL,
                phone VARCHAR(15) NOT NULL UNIQUE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS payments (
                payment_id INT AUTO_INCREMENT PRIMARY KEY,
                payment_method ENUM('Cash', 'UPI', 'Card') NOT NULL
            );

            CREATE TABLE IF NOT EXISTS orders (
                order_id INT AUTO_INCREMENT PRIMARY KEY,
                customer_id INT,
                payment_id INT,
                order_details TEXT NOT NULL,
                order_status VARCHAR(50) DEFAULT 'Pending',
                order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (customer_id) REFERENCES customers(customer_id) ON DELETE CASCADE,
                FOREIGN KEY (payment_id) REFERENCES payments(payment_id)
            );

            INSERT IGNORE INTO payments (payment_method) VALUES ('Cash'), ('UPI'), ('Card');
        `;

    // Run schema statements separate (simple split by ;)
    const conn = await pool.getConnection();
    const statements = schema.split(';').filter(s => s.trim());
    for (const stmt of statements) {
      await conn.query(stmt);
    }
    conn.release();

    console.log('✅ Connected to MySQL Database & Schema Verified');
    return true;
  } catch (err) {
    console.error('❌ Database initialization failed:', err.message);
    return false;
  }
}

// Email Transporter
function getTransporter() {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) return null;
  return nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
  });
}

// Send Email
function sendOrderEmailToAdmin(order) {
  const transporter = getTransporter();
  if (!transporter) return Promise.resolve();
  const itemsList = order.items.map(i => `  • ${i.name} x ${i.quantity} = ₹${i.price * i.quantity}`).join('\n');
  const html = `
    <h2>New order #${order.id}</h2>
    <p><strong>Customer:</strong> ${order.name}</p>
    <p><strong>Phone:</strong> ${order.phone}</p>
    <p><strong>Payment:</strong> ${order.paymentMethod}</p>
    <p><strong>Items:</strong></p>
    <pre>${itemsList}</pre>
    <p><strong>Total: ₹${order.total}</strong></p>
    <p><small>${order.createdAt}</small></p>
  `;
  return transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: ADMIN_EMAIL,
    subject: `Healthy Wealthy – New order #${order.id} from ${order.name}`,
    html
  }).catch(err => console.error('Email error:', err));
}

// API: Place Order
app.post('/api/order', async (req, res) => {
  const connection = await pool.getConnection();
  try {
    const { name, phone, paymentMethod, items, total } = req.body;

    if (!name || !phone || !items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    await connection.beginTransaction();

    // 1. Get or Create Customer
    let [customerRows] = await connection.execute('SELECT customer_id FROM customers WHERE phone = ?', [phone]);
    let customerId;

    if (customerRows.length > 0) {
      customerId = customerRows[0].customer_id;
    } else {
      const [res] = await connection.execute('INSERT INTO customers (name, phone) VALUES (?, ?)', [name, phone]);
      customerId = res.insertId;
    }

    // 2. Get Payment ID
    // Normalizing input (e.g. 'upi' -> 'UPI')
    const pMethod = paymentMethod.charAt(0).toUpperCase() + paymentMethod.slice(1).toLowerCase();
    // Handle edge case for 'Card' if user sends something else
    const validMethods = ['Cash', 'UPI', 'Card'];
    const methodToUse = validMethods.includes(pMethod) ? pMethod : 'Cash'; // Default or error?

    let [paymentRows] = await connection.execute('SELECT payment_id FROM payments WHERE payment_method = ?', [methodToUse]);

    if (paymentRows.length === 0) {
      // Should not happen if seeded, but robust fallback
      throw new Error('Invalid payment method');
    }
    const paymentId = paymentRows[0].payment_id;

    // 3. Serialize Order Details
    const orderDetails = JSON.stringify({ items, total });

    // 4. Insert Order
    const [orderRes] = await connection.execute(
      'INSERT INTO orders (customer_id, payment_id, order_details, order_status) VALUES (?, ?, ?, ?)',
      [customerId, paymentId, orderDetails, 'Pending']
    );
    const orderId = orderRes.insertId;

    await connection.commit();

    const orderObj = {
      id: orderId,
      name,
      phone,
      paymentMethod,
      items,
      total,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };

    sendOrderEmailToAdmin(orderObj);
    res.json({ success: true, orderId: orderId, message: 'Order placed successfully' });

  } catch (err) {
    await connection.rollback();
    console.error('Order Error:', err);
    res.status(500).json({ success: false, message: 'Server error processing order' });
  } finally {
    connection.release();
  }
});

// API: Get All Orders (for Admin)
app.get('/api/orders', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
            SELECT o.order_id, c.name, c.phone, p.payment_method, 
                   o.order_details, o.order_status, o.order_date
            FROM orders o
            JOIN customers c ON o.customer_id = c.customer_id
            JOIN payments p ON o.payment_id = p.payment_id
            ORDER BY o.order_date DESC
        `);

    // Transform to frontend format
    const orders = rows.map(row => {
      let details = { items: [], total: 0 };
      try {
        details = JSON.parse(row.order_details);
      } catch (e) { console.error('JSON Parse Error', e); }

      return {
        id: row.order_id,
        name: row.name,
        phone: row.phone,
        paymentMethod: row.payment_method,
        items: details.items || [],
        total: details.total || 0,
        status: row.order_status.toLowerCase(), // 'Pending' -> 'pending' for UI badge class
        createdAt: row.order_date
      };
    });

    res.json(orders);

  } catch (err) {
    console.error('Fetch Orders Error:', err);
    res.status(500).json({ success: false, message: 'Failed to fetch orders' });
  }
});

// API: Update Order Status
app.patch('/api/orders/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    // Map frontend 'pending'/'served' to DB 'Pending'/'Served' (or whatever logic)
    // User schema has 'Pending' default. Let's capitalize first letter.
    const dbStatus = status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();

    const [result] = await pool.execute('UPDATE orders SET order_status = ? WHERE order_id = ?', [dbStatus, id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    res.json({ success: true, message: 'Order updated' });
  } catch (err) {
    console.error('Update Status Error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Admin Page Route
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin.html'));
});

// Serve frontend
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Start Server
if (require.main === module) {
  (async () => {
    await initDb();
    app.listen(PORT, () => {
      console.log(`Healthy Wealthy server at http://localhost:${PORT}`);
      console.log(`Admin orders: http://localhost:${PORT}/admin`);
    });
  })();
}

module.exports = app;
