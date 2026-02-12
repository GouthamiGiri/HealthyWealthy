# Healthy Bowl - Cafe Website

A beautiful, modern, and fully functional cafe website built with HTML, CSS, and JavaScript.

## Features

### 🎨 Design Highlights
- **Color Scheme**: Fresh green palette inspired by healthy food websites (carrots-india.com & healthybowl.in)
- **Modern Layout**: Clean, responsive design with smooth transitions and animations
- **Beautiful Typography**: Clear, readable fonts with proper hierarchy
- **Hover Effects**: Interactive elements with color changes (green for veg, red for non-veg, yellow for egg)

### 🍱 Main Features

1. **Home Page**
   - Eye-catching hero section with tagline "Fresh • Wholesome • Balanced"
   - Hamburger navigation menu (fixed position)
   - Shopping cart icon in header with item count badge

2. **Category Selection**
   - Three main categories: Vegetarian, Non-Vegetarian, and Egg
   - Hover effects with category-specific colors
   - "Why Choose Us" section with 3 feature boxes:
     - 100% Organic
     - Healthy & Fresh
     - Quick Service

3. **Vegetarian Sub-Menu** (Pure Veg, Pure Vibes)
   - Three sub-categories in medium square boxes:
     - Bowls
     - Smoothies
     - Combos

4. **Menu Items Display**
   - Grid layout showing 6 items (3 up, 3 down)
   - Each item shows:
     - Beautiful food image
     - Name and description
     - Price
     - Add (+) and Remove (-) buttons
   - Cart updates in real-time in the header
   - Back button to navigate to previous screens

5. **Shopping Cart**
   - Sidebar cart visible on the right side
   - Shows all items with quantities
   - Add/remove/delete functionality
   - Running total display
   - Checkout button

6. **Checkout Page**
   - Customer information form:
     - Name input
     - Phone number input (validates 10 digits)
   - Payment options:
     - UPI
     - Cash on Delivery
   - Order summary display
   - Submit button to place order

7. **About Us Section**
   - Founder story about Honnusri:
     - Engineer turned entrepreneur
     - Passion for healthy food
     - Vision for the cafe
   - Founder photo placeholder
   - Mission and Vision boxes

8. **Contact Us Section**
   - "Feel free to contact us" heading
   - Phone number: 8618161188
   - Email and address
   - Clean, accessible layout

9. **FAQ Section**
   - Expandable/collapsible questions:
     - Is your food 100% organic?
     - How fresh is the food?
     - Do you accommodate dietary restrictions?
     - What are your delivery hours?
     - Can I customize my bowl?

10. **Footer**
    - Quick links
    - Social media icons
    - Copyright information

### 🛠️ Technical Features
- Fully responsive design (works on mobile, tablet, desktop)
- No external dependencies except Font Awesome icons
- Vanilla JavaScript (no jQuery or frameworks needed)
- Clean, maintainable code
- Fast loading times
- Smooth scrolling and transitions

## How to Use

1. **Open the website**: Simply open `index.html` in any modern web browser
2. **Navigate**: Use the hamburger menu or click on category cards
3. **Order**: 
   - Select Vegetarian category
   - Choose Bowls, Smoothies, or Combos
   - Add items to cart using the + button
   - View cart by clicking the cart icon
   - Proceed to checkout
   - Fill in details and place order

## File Structure

```
HB/
├── index.html      # Main HTML file
├── styles.css      # All styling
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## Color Palette

- Primary Green: #4CAF50
- Dark Green: #2E7D32
- Light Green: #81C784
- Accent Orange: #FF6B35
- Red: #E53935
- Yellow: #FFC107
- White: #FFFFFF
- Light Gray: #F5F5F5

## Menu Items

### Bowls (6 items)
- Mediterranean Bowl - ₹299
- Buddha Bowl - ₹349
- Protein Power Bowl - ₹329
- Mexican Fiesta Bowl - ₹319
- Asian Fusion Bowl - ₹289
- Green Goddess Bowl - ₹279

### Smoothies (6 items)
- Green Detox Smoothie - ₹179
- Berry Blast Smoothie - ₹189
- Tropical Paradise - ₹199
- Protein Power Smoothie - ₹209
- Chocolate Dream - ₹219
- Immunity Booster - ₹189

### Combos (6 items)
- Breakfast Combo - ₹449
- Lunch Special - ₹459
- Power Meal - ₹499
- Wellness Combo - ₹519
- Tropical Delight - ₹469
- Mexican Feast - ₹509

## Customization

To add more items or categories:
1. Open `script.js`
2. Edit the `menuData` object
3. Add your items with: id, name, description, price, image

To change colors:
1. Open `styles.css`
2. Edit the CSS variables in `:root`

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## Future Enhancements

- Add Non-Vegetarian and Egg menu items
- Integrate real payment gateway
- Add user authentication
- Order tracking system
- Customer reviews and ratings
- Location-based delivery
- Recipe blog section

## Contact

Phone: 8618151189  
Email: anushreekm9@gmail.com  

See **ADMIN_SETUP.md** for admin orders view and email notifications.

---

Built with ❤️ for healthy eating!
