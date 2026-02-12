# How to Change Photos - Step by Step Guide

Follow these simple steps to add your own cafe and food photos to the Healthy Wealthy website.

---

## Step 1: Prepare Your Photos

- **Format:** Use JPG or PNG (JPG recommended for smaller file size)
- **Size:** 400×300 pixels works best for menu items; 400×250 for sub-category cards
- **Naming:** Use the exact filenames listed below so the website finds them

---

## Step 2: Create the Images Folder

1. Open your project folder (the same folder as `index.html`)
2. Create a folder named `images` if it doesn't exist
3. Your structure should look like:
   ```
   HB/
   ├── index.html
   ├── styles.css
   ├── script.js
   └── images/     ← Your photos go here
   ```

---

## Step 3: Add Your Photos

Copy your photo files into the `images` folder and use these exact names:

### Sub-Category Cards (shown when you select Bowls/Smoothies/Combos)

| File Name | Where it appears |
|-----------|------------------|
| veg-bowls.jpg | Vegetarian → Bowls card |
| veg-smoothies.jpg | Vegetarian → Smoothies card |
| veg-combos.jpg | Vegetarian → Combos card |
| egg-bowls.jpg | Eggetarian → Bowls card |
| egg-smoothies.jpg | Eggetarian → Smoothies card |
| egg-combos.jpg | Eggetarian → Combos card |
| nonveg-bowls.jpg | Non-Veg → Bowls card |
| nonveg-smoothies.jpg | Non-Veg → Smoothies card |
| nonveg-combos.jpg | Non-Veg → Combos card |

### Vegetarian Menu Items

| File Name | Menu Item |
|-----------|-----------|
| veg-bowl1.jpg | Green Goddess Bowl |
| veg-bowl2.jpg | Paneer Power Bowl |
| veg-bowl3.jpg | Rainbow Veggie Bowl |
| veg-bowl4.jpg | Protein Chickpea Bowl |
| veg-bowl5.jpg | Golden Turmeric Bowl |
| veg-bowl6.jpg | Desi Tadka Veg Bowl |
| veg-smoothie1.jpg | Mango Gold Smoothie |
| veg-smoothie2.jpg | Berry Bliss Smoothie |
| veg-smoothie3.jpg | Green Detox Smoothie |
| veg-smoothie4.jpg | Banana Almond Oats Shake |
| veg-smoothie5.jpg | Choco Oats Smoothie |
| veg-smoothie6.jpg | Papaya Pineapple Cooler |
| veg-combo1.jpg | Veg Burger Combo |
| veg-combo2.jpg | Garden Veg Pizza Combo |
| veg-combo3.jpg | Paneer Taco Combo |
| veg-combo4.jpg | Veg Sandwich Combo |
| veg-combo5.jpg | Falafel Burger Combo |
| veg-combo6.jpg | Veg Wrap Combo |

### Eggetarian Menu Items

| File Name | Menu Item |
|-----------|-----------|
| egg-bowl1.jpg to egg-bowl6.jpg | Egg bowls |
| egg-smoothie1.jpg to egg-smoothie6.jpg | Egg smoothies |
| egg-combo1.jpg to egg-combo6.jpg | Egg combos |

### Non-Vegetarian Menu Items

| File Name | Menu Item |
|-----------|-----------|
| nonveg-bowl1.jpg to nonveg-bowl6.jpg | Chicken bowls |
| nonveg-smoothie1.jpg to nonveg-smoothie6.jpg | Protein smoothies |
| nonveg-combo1.jpg to nonveg-combo6.jpg | Chicken combos |

### Founder Photo

| File Name | Where it appears |
|-----------|------------------|
| founder-honnusri.jpg | About Us section |

---

## Step 4: Alternative - Change Photo Paths in Code

If you want to use different filenames or a different folder:

1. Open `script.js` in a text editor
2. Find the line: `const IMG_PATH = 'images/';`
3. Change it to your folder, e.g., `const IMG_PATH = 'my-photos/';`
4. In the `menuData` object, change each `image: IMG_PATH + 'veg-bowl1.jpg'` to use your filename

Example - to use a different image for Green Goddess Bowl:
```javascript
{ id: 'bowl-1', name: 'Green Goddess Bowl', description: '...', price: 279, image: 'images/my-bowl-photo.jpg' },
```

---

## Step 5: Test Your Photos

1. Save all files
2. Open `index.html` in your web browser
3. Navigate to each menu section and check if photos load
4. If a photo doesn't load, you'll see a placeholder - double-check the filename matches exactly (case-sensitive on some systems)

---

## Quick Tips

- **Start with a few:** You don't need all photos at once. Add them gradually.
- **Placeholder:** If a file is missing, a "Add Your Photo" placeholder will show automatically.
- **File extension:** Use lowercase `.jpg` (not .JPG) for consistency.
- **No spaces:** Don't use spaces in filenames; use hyphens (e.g., `veg-bowl1.jpg` not `veg bowl 1.jpg`).

---

## Troubleshooting

**Photo not showing?**
- Check the filename matches exactly (including .jpg)
- Ensure the file is in the `images` folder
- Refresh the browser (Ctrl+F5 or Cmd+Shift+R)

**Wrong photo showing?**
- Verify you named the file correctly for that menu item
- Check the order in script.js - veg-bowl1.jpg = first bowl, etc.

---

Need help? Call 8618161188
