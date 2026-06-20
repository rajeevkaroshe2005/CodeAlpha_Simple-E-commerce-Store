// =============================================================
// Seed Script - Populate the database with sample products
// =============================================================
// This script is used to insert sample product data into the
// MongoDB database for testing and development purposes.
// 
// Usage: Run this script from the backend folder:
//   node seed.js
//
// What it does:
// 1. Connects to MongoDB using the connection string from .env
// 2. Deletes all existing products (clean slate)
// 3. Inserts 8 sample products with realistic data
// 4. Logs the results and exits
// =============================================================

const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables from the .env file in the project root
const path = require('path');
dotenv.config({ path: path.join(__dirname, '../.env') });

// Import the Product model
const Product = require('./models/Product');

// =============================================================
// Sample Product Data
// =============================================================
// These are the 8 sample products that will be inserted into
// the database. Each product has realistic data and uses
// picsum.photos for consistent placeholder images.
// =============================================================
const sampleProducts = [
  {
    name: 'Classic Denim Jacket',
    description:
      'A premium classic blue denim jacket made from 100% durable cotton. Features button closures, chest pockets, and a timeless fit for all seasons.',
    price: 2499.00,
    image: 'images/products/denim_jacket.png',
    category: 'Fashion',
    stock: 25,
  },
  {
    name: 'Elegant Floral Summer Dress',
    description:
      'Lightweight and breathable floral print summer dress with an adjustable waist tie and flattering A-line silhouette. Perfect for casual outings and sunny days.',
    price: 1899.00,
    image: 'images/products/floral_dress.png',
    category: 'Fashion',
    stock: 30,
  },
  {
    name: 'Tailored Blazer Jacket',
    description:
      'A sharp, modern slim-fit blazer tailored for smart-casual and professional occasions. Features a breathable lining, double button closure, and clean pockets.',
    price: 4599.00,
    image: 'images/products/tailored_blazer.png',
    category: 'Fashion',
    stock: 15,
  },
  {
    name: 'Minimalist Quartz Wristwatch',
    description:
      'A sleek, minimalist quartz wristwatch featuring a genuine leather strap, scratch-resistant glass, and water resistance up to 30m. The perfect accessory for any outfit.',
    price: 3299.00,
    image: 'images/products/minimalist_watch.png',
    category: 'Fashion',
    stock: 40,
  },
  {
    name: 'Retro High-Top Sneakers',
    description:
      'Classic high-top canvas sneakers with cushioned insoles, vulcanized rubber soles, and retro styling. Perfect for everyday streetwear comfort.',
    price: 2999.00,
    image: 'images/products/retro_sneakers.png',
    category: 'Fashion',
    stock: 100,
  },
  {
    name: 'Designer Leather Handbag',
    description:
      'Premium genuine leather designer handbag featuring a spacious main compartment, secure zipper pocket, and adjustable shoulder strap. Elevate your everyday style.',
    price: 5499.00,
    image: 'images/products/leather_handbag.png',
    category: 'Fashion',
    stock: 35,
  },
  {
    name: 'Premium Cotton Hoodie',
    description:
      'Ultra-soft and cozy fleece-lined hoodie with a spacious kangaroo pocket and adjustable drawstring hood. Perfect for layering and staying warm in style.',
    price: 1799.00,
    image: 'images/products/cotton_hoodie.png',
    category: 'Fashion',
    stock: 50,
  },
  {
    name: 'Aviator Polarized Sunglasses',
    description:
      'Classic metal-framed aviator sunglasses with polarized, UV400 protective lenses to block glare while keeping your outfit timelessly stylish.',
    price: 1299.00,
    image: 'images/products/aviator_sunglasses.png',
    category: 'Fashion',
    stock: 60,
  },
  {
    name: 'Warm Woolen Winter Scarf',
    description:
      'Soft, thick knit winter scarf made from premium wool blend. Features classic ribbed texture and long length to keep you cozy and fashionable during cold days.',
    price: 799.00,
    image: 'images/products/winter_scarf.png',
    category: 'Fashion',
    stock: 80,
  },
  {
    name: 'Classic Cotton Chino Pants',
    description:
      'Comfortable and versatile slim-fit chino pants crafted from stretch cotton twill. Features side pockets and button-through back pockets for a clean, smart-casual look.',
    price: 1999.00,
    image: 'images/products/cotton_chinos.png',
    category: 'Fashion',
    stock: 45,
  },
  {
    name: 'Summer Linen Button-Down Shirt',
    description:
      'Breathable and lightweight linen-cotton blend short-sleeve button-down shirt. Features a relaxed fit and button-down collar, ideal for warm weather comfort.',
    price: 1499.00,
    image: 'images/products/linen_shirt.png',
    category: 'Fashion',
    stock: 75,
  },
  {
    name: 'Elegant Suede Chelsea Boots',
    description:
      'Timeless Chelsea boots crafted from premium water-resistant suede. Features elastic side gores and pull tabs for easy slip-on wear, finished with a durable rubber sole.',
    price: 3999.00,
    image: 'images/products/chelsea_boots.png',
    category: 'Fashion',
    stock: 20,
  },
];

// =============================================================
// Seed Function - Main execution
// =============================================================
const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB for seeding');

    // Delete all existing products to start fresh
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    // Insert all sample products at once
    const createdProducts = await Product.insertMany(sampleProducts);
    console.log(`🌱 Successfully seeded ${createdProducts.length} products:`);

    // Log each inserted product for confirmation
    createdProducts.forEach((product, index) => {
      console.log(`   ${index + 1}. ${product.name} - $${product.price}`);
    });

    console.log('\n✅ Database seeding completed successfully!');

    // Exit the process with success code
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding Error:', error.message);

    // Exit the process with failure code
    process.exit(1);
  }
};

// Run the seed function
seedDatabase();
