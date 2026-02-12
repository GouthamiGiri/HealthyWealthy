# Admin & order notifications

## View orders (admin)

- **URL:** `http://localhost:3000/admin` (when the server is running)
- Lists all orders with **customer details**: name, phone, payment method, items, total, date.
- Use **Refresh** to reload the list.

## Email order notifications

Order details are sent to **anushreekm9@gmail.com** when a customer places an order (if email is configured).

To enable email:

1. Install dependencies: `npm install`
2. Set environment variables (e.g. Gmail):
   - `EMAIL_USER` = your Gmail address
   - `EMAIL_PASS` = Gmail **App Password** (not your normal password)
3. Create an App Password: Google Account → Security → 2-Step Verification → App passwords.
4. Run the server: `npm start`

If `EMAIL_USER` and `EMAIL_PASS` are not set, orders are still saved and visible on the admin page; only the email step is skipped.

## Admin contact (used in app)

- **Phone:** 8618151189  
- **Email:** anushreekm9@gmail.com  

These are shown in the Contact section and used as the email recipient for new orders.
