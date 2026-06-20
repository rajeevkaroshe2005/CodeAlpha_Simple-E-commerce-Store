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
    name: 'Wireless Bluetooth Headphones',
    description:
      'Premium noise-cancelling wireless headphones with 30-hour battery life, deep bass, and crystal-clear sound. Perfect for music lovers and professionals.',
    price: 79.99,
    image: 'https://picsum.photos/seed/headphones/400/400',
    category: 'Electronics',
    stock: 25,
  },
  {
    name: 'Smart Fitness Watch',
    description:
      'Track your health and fitness with heart rate monitoring, GPS, sleep tracking, and 50+ workout modes. Water-resistant up to 50 meters.',
    price: 199.99,
    image: 'https://picsum.photos/seed/smartwatch/400/400',
    category: 'Electronics',
    stock: 30,
  },
  {
    name: 'Premium Leather Backpack',
    description:
      'Handcrafted genuine leather backpack with laptop compartment, multiple pockets, and adjustable straps. Perfect for work and travel.',
    price: 129.99,
    image: 'https://picsum.photos/seed/backpack/400/400',
    category: 'Accessories',
    stock: 15,
  },
  {
    name: 'Minimalist Running Shoes',
    description:
      'Ultra-lightweight running shoes with responsive cushioning, breathable mesh upper, and durable rubber outsole for all-terrain running.',
    price: 89.99,
    image: 'https://picsum.photos/seed/shoes/400/400',
    category: 'Footwear',
    stock: 40,
  },
  {
    name: 'Organic Cotton T-Shirt',
    description:
      'Soft and sustainable organic cotton t-shirt with a modern fit. Available in multiple colors. Eco-friendly and comfortable all day.',
    price: 34.99,
    image: 'https://picsum.photos/seed/tshirt/400/400',
    category: 'Clothing',
    stock: 100,
  },
  {
    name: 'Portable Bluetooth Speaker',
    description:
      'Compact waterproof Bluetooth speaker with 360° surround sound, 12-hour playtime, and built-in microphone for hands-free calls.',
    price: 49.99,
    image: 'https://picsum.photos/seed/speaker/400/400',
    category: 'Electronics',
    stock: 35,
  },
  {
    name: 'Classic Aviator Sunglasses',
    description:
      'Timeless aviator sunglasses with polarized UV400 lenses, lightweight metal frame, and premium carrying case included.',
    price: 59.99,
    image: 'https://picsum.photos/seed/sunglasses/400/400',
    category: 'Accessories',
    stock: 50,
  },
  {
    name: 'Stainless Steel Water Bottle',
    description:
      'Double-wall vacuum insulated water bottle keeps drinks cold for 24 hours or hot for 12 hours. BPA-free and leak-proof design.',
    price: 24.99,
    image: 'https://picsum.photos/seed/bottle/400/400',
    category: 'Accessories',
    stock: 60,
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
