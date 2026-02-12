// Cart State
let cart = [];
let currentCategoryMenu = 'veg-menu';
let currentMenuType = 'bowls';
let currentMenuCategory = 'veg';
let hasEnteredMenu = false; // Cart icon shown only after selecting menu

const MAX_ITEM_QTY = 3; // Max 3 of same item; bulk orders → contact number
const BULK_PHONE = '8618151189';
const IMG_PATH = 'images/';

// Menu Items Data - Add your photos in images/ folder (see PHOTOS_GUIDE.md)
const menuData = {
    bowls: [
        { id: 'bowl-1', name: 'Green Goddess Bowl', description: 'Spinach, quinoa, avocado, cucumber, lemon dressing', price: 279, image: IMG_PATH + 'vbowl-1.jpg' },
        { id: 'bowl-2', name: 'Paneer Power Bowl', description: 'Grilled paneer, brown rice, veggies, mint yogurt', price: 329, image: IMG_PATH + 'vbowl-2.webp' },
        { id: 'bowl-3', name: 'Rainbow Veggie Bowl', description: 'Beetroot, carrot, corn, beans, seeds & herbs', price: 299, image: IMG_PATH + 'vbowl-3.webp' },
        { id: 'bowl-4', name: 'Protein Chickpea Bowl', description: 'Chickpeas, veggies, olive oil, tahini dressing', price: 269, image: IMG_PATH + 'vbowl-4.avif' },
        { id: 'bowl-5', name: 'Mediterranean Bowl', description: 'Vegetarian lentil salad with fried cheese, greens and fresh vegeables', price: 289, image: IMG_PATH + 'vbowl-5.jpg' },
        { id: 'bowl-6', name: 'Desi Tadka Veg Bowl', description: 'Spiced veggies, millet, desi masala', price: 259, image: IMG_PATH + 'vegbowl-6.jpg' }
    ],
    smoothies: [
        { id: 'smoothie-1', name: 'Banana Peanut Power ', description: 'Banana + peanut butter + milk/almond milk. High protein, keeps you full longer', price: 199, image: IMG_PATH + 'smoothy-1.jpg' },
        { id: 'smoothie-2', name: 'Green Detox Smoothie ', description: 'Spinach + green apple + cucumber + lemon. Great for digestion & cleansing', price: 179, image: IMG_PATH + 'smoothy-2.jpg' },
        { id: 'smoothie-3', name: 'Berry Blast ', description: 'Strawberry + blueberry + yogurt. Rich in antioxidants, immunity booster', price: 189, image: IMG_PATH + 'smoothy-3.jpg' },
        { id: 'smoothie-4', name: 'Mango Turmeric Glow ', description: 'Mango + turmeric + ginger + coconut milk. Anti-inflammatory & skin-friendly', price: 199, image: IMG_PATH + 'smoothy-4.jpg' },
        { id: 'smoothie-5', name: 'Avocado Chocolate Smoothie ', description: 'Avocado + cocoa powder + dates. Healthy fats with zero guilt', price: 209, image: IMG_PATH + 'smoothie-5.avif' },
        { id: 'smoothie-6', name: 'Oats Almond Energy Smoothie ', description: 'Oats + almond milk + honey. Perfect breakfast smoothie', price: 179, image: IMG_PATH + 'smoothy-6.webp' }
    ],
    combos: [
        { id: 'combo-1', name: 'Veg Burger Combo', description: 'Multigrain veg burger + air-fried tapioca chips + lime soda', price: 299, image: IMG_PATH + 'vegcombo1.jpeg' },
        { id: 'combo-2', name: 'Garden Veg Pizza Combo', description: 'Multigrain veg pizza + sweet potato chips + mint cooler', price: 329, image: IMG_PATH + 'vegcombo2.jpeg' },
        { id: 'combo-3', name: 'Paneer Taco Combo', description: 'Paneer taco + air corn chips + detox water', price: 319, image: IMG_PATH + 'vegcombo3.jpeg' },
        { id: 'combo-4', name: 'Veg Sandwich Combo', description: 'Multigrain veg sandwich + tapioca chips + cucumber water', price: 279, image: IMG_PATH + 'vegcombo4.jpeg' },
        { id: 'combo-5', name: 'Falafel Burger Combo', description: 'Atta falafel burger + sweet potato chips + sweet lime soda', price: 309, image: IMG_PATH + 'vegcombo5.jpeg' },
        { id: 'combo-6', name: 'Veg Wrap Combo', description: 'Whole wheat veg wrap + air-fried chips + orange sparkle', price: 289, image: IMG_PATH + 'vegcombo6.jpeg' }
    ],
    'egg-bowls': [
        { id: 'egg-bowl-1', name: 'Egg Protein Bowl', description: 'Boiled eggs, brown rice, veggies', price: 299, image: IMG_PATH + 'ebowl-1.jpg' },
        { id: 'egg-bowl-2', name: 'Anda Tadka Bowl', description: 'Masala eggs, millet, onions', price: 279, image: IMG_PATH + 'ebowl-2.jpg' },
        { id: 'egg-bowl-3', name: 'Avocado Egg Bowl', description: 'Eggs, avocado, quinoa', price: 329, image: IMG_PATH + 'ebowl-3.webp' },
        { id: 'egg-bowl-4', name: 'Mediterranean Egg Bowl', description: 'Eggs, olives, veggies, herbs', price: 309, image: IMG_PATH + 'ebowl-4.jpg' },
        { id: 'egg-bowl-5', name: 'Herb Scramble Bowl', description: 'Scrambled eggs, greens', price: 269, image: IMG_PATH + 'ebowl-5.jpg' },
        { id: 'egg-bowl-6', name: 'Spicy Masala Egg Bowl', description: 'Eggs, spicy desi masala', price: 289, image: IMG_PATH + 'ebowl-6.jpg' }
    ],
    'egg-smoothies': [
        { id: 'egg-smoothie-1', name: 'Banana Peanut Egg Shake', description: 'Banana, peanut butter, egg, oats', price: 199, image: IMG_PATH + 'egg-smoothie1.jpg' },
        { id: 'egg-smoothie-2', name: 'Dates Energy Egg Smoothie', description: 'Dates, egg, milk, energy boost', price: 209, image: IMG_PATH + 'egg-smoothie2.jpg' },
        { id: 'egg-smoothie-3', name: 'Berry Protein Smoothie', description: 'Mixed berries, egg, yogurt', price: 219, image: IMG_PATH + 'egg-smoothie3.jpg' },
        { id: 'egg-smoothie-4', name: 'Vanilla Egg Power Shake', description: 'Vanilla, egg, oats, milk', price: 189, image: IMG_PATH + 'egg-smoothie4.jpg' },
        { id: 'egg-smoothie-5', name: 'Choco Egg Oats Shake', description: 'Cocoa, egg, oats, milk', price: 199, image: IMG_PATH + 'egg-smoothie5.jpg' },
        { id: 'egg-smoothie-6', name: 'Apple Cinnamon Oats Smoothie', description: 'Apple, cinnamon, oats, no sugar', price: 179, image: IMG_PATH + 'egg-smoothie6.jpg' }
    ],
    'egg-combos': [
        { id: 'egg-combo-1', name: 'Egg Burger Combo', description: 'Multigrain egg burger + air-fried chips + lime soda', price: 329, image: IMG_PATH + 'eggcombo1.jpg' },
        { id: 'egg-combo-2', name: 'Egg Pizza Combo', description: 'Multigrain egg pizza + sweet potato chips + mint cooler', price: 349, image: IMG_PATH + 'eggcombo2.jpg' },
        { id: 'egg-combo-3', name: 'Egg Taco Combo', description: 'Egg taco + air corn chips + detox water', price: 319, image: IMG_PATH + 'eggcombo3.jpg' },
        { id: 'egg-combo-4', name: 'Egg Sandwich Combo', description: 'Multigrain egg sandwich + tapioca chips + cucumber water', price: 299, image: IMG_PATH + 'eggcombo4.jpg' },
        { id: 'egg-combo-5', name: 'Protein Egg Burger Combo', description: 'Double egg burger + air-fried chips + sweet lime soda', price: 369, image: IMG_PATH + 'eggcombo5.jpg' },
        { id: 'egg-combo-6', name: 'Egg Wrap Combo', description: 'Whole wheat egg wrap + chips + orange sparkle', price: 309, image: IMG_PATH + 'eggcombo6.jpg' }
    ],
    'nonveg-bowls': [
        { id: 'nonveg-bowl-1', name: 'Chicken Protein Bowl', description: 'Grilled chicken, brown rice, veggies', price: 379, image: IMG_PATH + 'nbowl-1.jpg' },
        { id: 'nonveg-bowl-2', name: 'Tandoori Chicken Bowl', description: 'Tandoori chicken, millet', price: 389, image: IMG_PATH + 'nbowl-2.png' },
        { id: 'nonveg-bowl-3', name: 'Grilled Herb Chicken Bowl', description: 'Herbs, greens, quinoa', price: 369, image: IMG_PATH + 'nbowl-3.jpg' },
        { id: 'nonveg-bowl-4', name: 'Lemon Pepper Chicken Bowl', description: 'Mild & refreshing', price: 359, image: IMG_PATH + 'nbowl-4.webp' },
        { id: 'nonveg-bowl-5', name: 'Teriyaki Chicken Bowl', description: 'Asian-style healthy bowl', price: 379, image: IMG_PATH + 'nbowl-5.jpg' },
        { id: 'nonveg-bowl-6', name: 'Desi Masala Chicken Bowl', description: 'Spicy Indian flavours', price: 369, image: IMG_PATH + 'nbowl-6.jpg' }
    ],
    'nonveg-smoothies': [
        { id: 'nonveg-smoothie-1', name: 'Muscle Fuel Smoothie', description: 'Protein-packed energy blend', price: 249, image: IMG_PATH + 'nonveg-smoothie1.jpg' },
        { id: 'nonveg-smoothie-2', name: 'Peanut Butter Bulk Shake', description: 'Peanut butter, protein, banana', price: 259, image: IMG_PATH + 'nonveg-smoothie2.jpg' },
        { id: 'nonveg-smoothie-3', name: 'Berry Recovery Smoothie', description: 'Berries, protein, antioxidants', price: 239, image: IMG_PATH + 'nonveg-smoothie3.jpg' },
        { id: 'nonveg-smoothie-4', name: 'Chocolate Mass Gainer', description: 'Cocoa, protein, oats', price: 269, image: IMG_PATH + 'nonveg-smoothie4.jpg' },
        { id: 'nonveg-smoothie-5', name: 'Green Energy Smoothie', description: 'Spinach, protein, fruits', price: 229, image: IMG_PATH + 'nonveg-smoothie5.jpg' },
        { id: 'nonveg-smoothie-6', name: 'Oats Protein Smoothie', description: 'Oats, protein, milk', price: 219, image: IMG_PATH + 'nonveg-smoothie6.jpg' }
    ],
    'nonveg-combos': [
        { id: 'nonveg-combo-1', name: 'Chicken Burger Combo', description: 'Multigrain chicken burger + air-fried chips + lime soda', price: 399, image: IMG_PATH + 'nonvegcombo1.jpeg' },
        { id: 'nonveg-combo-2', name: 'Chicken Pizza Combo', description: 'Multigrain chicken pizza + sweet potato chips + mint cooler', price: 419, image: IMG_PATH + 'nonvegcombo2.jpeg' },
        { id: 'nonveg-combo-3', name: 'Chicken Taco Combo', description: 'Chicken taco + air corn chips + detox water', price: 389, image: IMG_PATH + 'nonvegcombo3.jpeg' },
        { id: 'nonveg-combo-4', name: 'Chicken Sandwich Combo', description: 'Multigrain chicken sandwich + tapioca chips + cucumber water', price: 379, image: IMG_PATH + 'nonvegcombo4.jpg' },
        { id: 'nonveg-combo-5', name: 'Spicy Chicken Burger Combo', description: 'Spicy burger + air-fried chips + sweet lime soda', price: 409, image: IMG_PATH + 'nonvegcombo5.jpg' },
        { id: 'nonveg-combo-6', name: 'Chicken Wrap Combo', description: 'Whole wheat chicken wrap + chips + orange sparkle', price: 389, image: IMG_PATH + 'nonvegcombo6.jpeg' }
    ]
};

// Initialize
document.addEventListener('DOMContentLoaded', function () {
    setupEventListeners();
    updateCartUI();
    initHomeSlider();
});

// Home image slider (smoothie, burger, wraps, lime soda + more)
function initHomeSlider() {
    const slider = document.getElementById('homeSlider');
    const prevBtn = document.getElementById('sliderPrev');
    const nextBtn = document.getElementById('sliderNext');
    if (!slider || !prevBtn || !nextBtn) return;
    const slides = slider.querySelectorAll('.slide');
    if (slides.length === 0) return;
    let idx = 0;
    function showSlide(i) {
        idx = ((i % slides.length) + slides.length) % slides.length;
        slides.forEach((s, k) => s.classList.toggle('active', k === idx));
    }
    showSlide(0);
    let interval = setInterval(() => showSlide(idx + 1), 4000);
    prevBtn.addEventListener('click', () => { clearInterval(interval); showSlide(idx - 1); interval = setInterval(() => showSlide(idx + 1), 4000); });
    nextBtn.addEventListener('click', () => { clearInterval(interval); showSlide(idx + 1); interval = setInterval(() => showSlide(idx + 1), 4000); });
}

// Event Listeners
function setupEventListeners() {
    // Hamburger menu
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Nav links - navbar and mobile menu
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('data-section');
            if (targetId) showSection(targetId);
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Landing page link cards (About, Contact, FAQ)
    document.querySelectorAll('.landing-link-card').forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = card.getAttribute('data-section');
            if (targetId) showSection(targetId);
        });
    });

    // Footer nav links
    document.querySelectorAll('.footer-nav').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('data-section');
            if (targetId) showSection(targetId);
        });
    });

    // Cart icon
    document.getElementById('cartIcon').addEventListener('click', () => {
        document.getElementById('cartSidebar').classList.toggle('active');
    });

    // Close cart
    document.getElementById('closeCart').addEventListener('click', () => {
        document.getElementById('cartSidebar').classList.remove('active');
    });

    // Category cards
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const category = card.getAttribute('data-category');
            handleCategoryClick(category);
        });
    });

    // Checkout button
    document.getElementById('checkoutBtn').addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        showCheckout();
    });

    // Order form
    document.getElementById('orderForm').addEventListener('submit', handleOrderSubmit);

    // FAQ items
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            faqItem.classList.toggle('active');
        });
    });
}

// Cart icon: show only after user selects Menu
function updateCartIconVisibility() {
    const cartIcon = document.getElementById('cartIcon');
    if (cartIcon) cartIcon.style.display = hasEnteredMenu ? 'flex' : 'none';
}

// Show Section
function showSection(sectionId, scrollToTop = true) {
    const menuSections = ['categories', 'veg-menu', 'egg-menu', 'nonveg-menu', 'menu-items'];
    if (menuSections.includes(sectionId)) hasEnteredMenu = true;
    updateCartIconVisibility();

    document.querySelectorAll('.section, .hero-section').forEach(section => {
        section.classList.remove('active-section');
    });
    const target = document.getElementById(sectionId);
    if (target) target.classList.add('active-section');
    if (scrollToTop) window.scrollTo(0, 0);
}

// Handle Category Click
function handleCategoryClick(category) {
    if (category === 'veg') {
        currentCategoryMenu = 'veg-menu';
        showSection('veg-menu');
    } else if (category === 'egg') {
        currentCategoryMenu = 'egg-menu';
        showSection('egg-menu');
    } else if (category === 'non-veg') {
        currentCategoryMenu = 'nonveg-menu';
        showSection('nonveg-menu');
    } else if (category === 'smoothies') {
        currentCategoryMenu = 'categories';
        showMenuItems('smoothies', 'veg');
    }
}

// Go back to the category sub-menu we came from
function goBackToCategory() {
    showSection(currentCategoryMenu);
}

// Get item theme: veg=green, egg/nonveg smoothies=green, egg bowls/combos=yellow, nonveg bowls/combos=red
function getItemTheme(category, type) {
    if (category === 'veg') return 'veg';
    if (type.includes('smoothie')) return 'smoothie-green';
    if (category === 'egg') return 'egg-yellow';
    return 'nonveg-red';
}

// Show Menu Items
function showMenuItems(type, category, scrollToTop = true) {
    currentMenuType = type;
    currentMenuCategory = category;

    const section = document.getElementById('menu-items');
    const title = document.getElementById('menuItemsTitle');
    const grid = document.getElementById('itemsGrid');

    if (type === 'smoothies')
        currentCategoryMenu = 'categories';
    else if (category === 'veg') currentCategoryMenu = 'veg-menu';
    else if (category === 'egg') currentCategoryMenu = 'egg-menu';
    else if (category === 'nonveg') currentCategoryMenu = 'nonveg-menu';

    const displayName = type.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    title.textContent = displayName;

    const items = menuData[type];
    if (!items) return;

    // Set theme class for item colors (red/yellow/green)
    section.className = 'items-section section active-section item-theme-' + getItemTheme(category, type);

    grid.innerHTML = '';

    items.forEach(item => {
        const itemCard = createItemCard(item, getItemTheme(category, type));
        grid.appendChild(itemCard);
    });

    showSection('menu-items', scrollToTop);
}

// Create Item Card (theme: veg, smoothie-green, egg-yellow, nonveg-red)
function createItemCard(item, theme) {
    const card = document.createElement('div');
    card.className = 'item-card item-theme-' + (theme || 'veg');

    const cartItem = cart.find(i => i.id === item.id);
    const quantity = cartItem ? cartItem.quantity : 0;
    const atMax = quantity >= MAX_ITEM_QTY;
    const addClick = atMax ? 'showBulkToast()' : `addToCart('${item.id}', '${item.name}', ${item.price}, '${item.image}')`;

    const imgFallback = "https://placehold.co/400x200/e8f5e9/2e7d32?text=Add+Photo";
    card.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="item-image" onerror="this.src='${imgFallback}'">
        <div class="item-info">
            <h3 class="item-name">${item.name}</h3>
            <p class="item-description">${item.description}</p>
            <div class="item-footer">
                <span class="item-price">₹${item.price}</span>
                <div class="item-actions">
                    ${quantity > 0 ? `
                        <button class="remove-btn" onclick="removeFromCart('${item.id}')">-</button>
                        <span class="item-quantity">${quantity}</span>
                    ` : ''}
                    <button class="add-btn ${atMax ? 'add-btn-max' : ''}" onclick="${addClick}" title="${atMax ? 'Max 3 - bulk orders call ' + BULK_PHONE : ''}">+</button>
                </div>
            </div>
        </div>
    `;

    return card;
}

// Bulk order toast
function showBulkToast() {
    const toast = document.getElementById('bulkToast');
    if (!toast) return;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4000);
}

// Add to Cart (max 3 per item)
function addToCart(id, name, price, image) {
    const existingItem = cart.find(item => item.id === id);
    const newQty = existingItem ? existingItem.quantity + 1 : 1;

    if (newQty > MAX_ITEM_QTY) {
        showBulkToast();
        return;
    }

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ id, name, price, image, quantity: 1 });
    }

    updateCartUI();
    refreshCurrentView();
}

// Remove from Cart
function removeFromCart(id) {
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity--;
        if (existingItem.quantity === 0) {
            cart = cart.filter(item => item.id !== id);
        }
    }

    updateCartUI();
    refreshCurrentView();
}

// Delete from Cart
function deleteFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}

// Update Cart UI
function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    // Update count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Update items
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: var(--gray); padding: 2rem;">Your cart is empty</p>';
        cartTotal.textContent = '₹0';
        return;
    }

    const cartImgFallback = "https://placehold.co/60x60/e8f5e9/2e7d32?text=+";
    cartItems.innerHTML = cart.map(item => {
        const canAddMore = item.quantity < MAX_ITEM_QTY;
        const addBtn = canAddMore
            ? `<button class="cart-item-btn" onclick="addToCart('${item.id}', '${item.name}', ${item.price}, '${item.image}')">+</button>`
            : `<button class="cart-item-btn cart-item-btn-max" onclick="showBulkToast()" title="Max 3 per item - bulk orders call ${BULK_PHONE}">+</button>`;
        return `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image" onerror="this.src='${cartImgFallback}'">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₹${item.price}</div>
                <div class="cart-item-actions">
                    <button class="cart-item-btn" onclick="removeFromCart('${item.id}')">-</button>
                    <span class="cart-item-quantity">${item.quantity}</span>
                    ${addBtn}
                </div>
            </div>
            <button class="remove-item" onclick="deleteFromCart('${item.id}')">Remove</button>
        </div>`;
    }).join('');

    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `₹${total}`;
}

// Refresh Current View (when cart updates while on menu items)
function refreshCurrentView() {
    const activeSection = document.querySelector('.section.active-section');
    if (activeSection && activeSection.id === 'menu-items') {
        showMenuItems(currentMenuType, currentMenuCategory, false);
    }
}

// Show Checkout
function showCheckout() {
    const checkoutItems = document.getElementById('checkoutItems');
    const checkoutTotal = document.getElementById('checkoutTotal');

    checkoutItems.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <span>${item.name} x ${item.quantity}</span>
            <span>₹${item.price * item.quantity}</span>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    checkoutTotal.textContent = `₹${total}`;

    showSection('checkout');
    document.getElementById('cartSidebar').classList.remove('active');
}

// Handle Order Submit - sends to Node backend, stays on same page
function handleOrderSubmit(e) {
    e.preventDefault();

    const name = document.getElementById('customerName').value;
    const phone = document.getElementById('customerPhone').value;
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const items = cart.map(item => ({ id: item.id, name: item.name, price: item.price, quantity: item.quantity }));

    const submitBtn = e.target.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Placing order...';

    fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, paymentMethod, items, total })
    })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                cart = [];
                updateCartUI();
                document.getElementById('orderForm').reset();
                document.getElementById('thankyouModal').classList.add('active');
                setTimeout(() => {
                    document.getElementById('thankyouModal').classList.remove('active');
                    showSection('categories');
                }, 3000);
            } else {
                alert(data.message || 'Order failed. Please try again.');
            }
        })
        .catch(() => {
            // Fallback: if no backend (static file), still complete order locally
            cart = [];
            updateCartUI();
            document.getElementById('orderForm').reset();
            document.getElementById('thankyouModal').classList.add('active');
            setTimeout(() => {
                document.getElementById('thankyouModal').classList.remove('active');
                showSection('categories');
            }, 3000);
        })
        .finally(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        });
}

// Make functions global
window.showSection = showSection;
window.showMenuItems = showMenuItems;
window.goBackToCategory = goBackToCategory;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.deleteFromCart = deleteFromCart;
window.showBulkToast = showBulkToast;