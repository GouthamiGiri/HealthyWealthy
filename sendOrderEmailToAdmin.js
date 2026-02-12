import { getTransporter, ADMIN_EMAIL } from './server';

export function sendOrderEmailToAdmin(order) {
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
  }).catch(() => { });
}
