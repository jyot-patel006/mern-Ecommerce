const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const mongoose = require('mongoose');
const Category = require('./models/category');
const Product = require('./models/product');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing data
    await Category.deleteMany({});
    await Product.deleteMany({});
    console.log('Cleared existing categories and products.');

    // Create Categories
    const categories = await Category.insertMany([
      { name: 'Electronics' },
      { name: 'Fashion' },
      { name: 'Home & Garden' },
      { name: 'Sports' }
    ]);
    console.log('Inserted categories.');

    const fs = require('fs');
    const path = require('path');
    const readImage = (filename) => {
      try {
        return {
          data: fs.readFileSync(path.join(__dirname, filename)),
          contentType: 'image/png',
        };
      } catch (err) {
        console.warn(`Could not read ${filename}, using empty buffer.`);
        return { data: Buffer.from(''), contentType: 'image/png' };
      }
    };

    // Create Products
    const products = [
      {
        name: 'Smartphone X',
        description: 'Latest model smartphone with 5G connectivity.',
        price: 1999,
        category: categories[0]._id,
        quantity: 50,
        shipping: true,
        photo: readImage('smartphone.png')
      },
      {
        name: 'Wireless Headphones',
        description: 'Noise cancelling wireless over-ear headphones.',
        price: 899,
        category: categories[0]._id,
        quantity: 30,
        shipping: true,
        photo: readImage('wirelessHeadphones.jpeg') // Updated to use provided image
      },
      {
        name: 'Cotton T-Shirt',
        description: 'Comfortable 100% cotton t-shirt in various colors.',
        price: 599,
        category: categories[1]._id,
        quantity: 100,
        shipping: true,
        photo: readImage('tshirt.png')
      },
      {
        name: 'Modern Lamp',
        description: 'Sleek design table lamp for your living room.',
        price: 1299,
        category: categories[2]._id,
        quantity: 20,
        shipping: true,
        photo: readImage('lamp.png')
      },
      {
        name: 'Soccer Ball',
        description: 'Standard size 5 soccer ball for professional play.',
        price: 749,
        category: categories[3]._id,
        quantity: 60,
        shipping: true,
        photo: readImage('soccer.png')
      }
    ];

    await Product.insertMany(products);
    console.log('Inserted products with real images.');

    console.log('Seeding completed successfully!');
    process.exit();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
