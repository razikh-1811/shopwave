const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany();
    await Product.deleteMany();
    await Order.deleteMany();
    console.log('Cleared existing data');

    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@shopwave.com',
      password: 'admin123',
      role: 'admin',
    });

    // Create regular user
    await User.create({
      name: 'John Doe',
      email: 'user@shopwave.com',
      password: 'user1234',
      role: 'user',
    });

    // Create products
    const products = await Product.insertMany([
      { name: 'iPhone 15 Pro', description: 'Latest Apple iPhone with titanium design and advanced camera system. Features A17 Pro chip, 48MP main camera, and Dynamic Island.', price: 79999, originalPrice: 84999, category: 'Electronics', brand: 'Apple', stock: 50, featured: true, ratings: 4.8, numReviews: 234, images: ['https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400'] },
      { name: 'Samsung Galaxy S24 Ultra', description: 'Samsung flagship with built-in S Pen, 200MP camera, and Snapdragon 8 Gen 3 processor for ultimate performance.', price: 89999, originalPrice: 94999, category: 'Electronics', brand: 'Samsung', stock: 35, featured: true, ratings: 4.7, numReviews: 189, images: ['https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400'] },
      { name: 'Sony WH-1000XM5 Headphones', description: 'Industry-leading noise cancellation headphones with 30-hour battery life and premium sound quality.', price: 24999, originalPrice: 29999, category: 'Electronics', brand: 'Sony', stock: 75, featured: true, ratings: 4.9, numReviews: 567, images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400'] },
      { name: 'MacBook Air M3', description: 'Incredibly thin and light laptop with M3 chip, 18-hour battery, and Liquid Retina display.', price: 114999, originalPrice: 119999, category: 'Electronics', brand: 'Apple', stock: 25, featured: true, ratings: 4.9, numReviews: 412, images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400'] },
      { name: 'Nike Air Max 270', description: 'Iconic Nike sneakers with Max Air unit for all-day cushioning. Perfect for casual wear and light workouts.', price: 8999, originalPrice: 10999, category: 'Clothing', brand: 'Nike', stock: 100, featured: false, ratings: 4.5, numReviews: 892, images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400'] },
      { name: 'Levi\'s 501 Original Jeans', description: 'The original blue jean since 1873. Straight fit with button fly, made from premium denim.', price: 3999, originalPrice: 4999, category: 'Clothing', brand: 'Levi\'s', stock: 150, featured: false, ratings: 4.4, numReviews: 1234, images: ['https://images.unsplash.com/photo-1542272604-787c3835535d?w=400'] },
      { name: 'The Alchemist', description: 'Paulo Coelho\'s masterpiece about following your dreams. A philosophical novel that has inspired millions worldwide.', price: 299, originalPrice: 399, category: 'Books', brand: 'HarperCollins', stock: 200, featured: false, ratings: 4.7, numReviews: 3421, images: ['https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400'] },
      { name: 'Instant Pot Duo 7-in-1', description: 'Multi-use programmable pressure cooker. Replaces 7 kitchen appliances. Perfect for quick, healthy meals.', price: 6999, originalPrice: 8999, category: 'Home & Garden', brand: 'Instant Pot', stock: 60, featured: false, ratings: 4.6, numReviews: 2156, images: ['https://images.unsplash.com/photo-1585515320310-259814833e62?w=400'] },
      { name: 'Yoga Mat Premium', description: 'Extra thick 6mm non-slip yoga mat with alignment lines. Eco-friendly TPE material, perfect for all yoga styles.', price: 1499, originalPrice: 1999, category: 'Sports', brand: 'Gaiam', stock: 80, featured: false, ratings: 4.3, numReviews: 876, images: ['https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400'] },
      { name: 'LEGO Technic Bugatti Chiron', description: 'Stunning 3599-piece replica of the Bugatti Chiron supercar. Features working W16 engine, gearbox, and aerodynamic rear wing.', price: 14999, originalPrice: 17999, category: 'Toys', brand: 'LEGO', stock: 30, featured: true, ratings: 4.8, numReviews: 645, images: ['https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400'] },
      { name: 'Dyson V15 Detect Vacuum', description: 'Laser-guided intelligent vacuum that reveals invisible dust. Up to 60 min run time with powerful suction.', price: 34999, originalPrice: 39999, category: 'Home & Garden', brand: 'Dyson', stock: 20, featured: true, ratings: 4.7, numReviews: 398, images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400'] },
      { name: 'Adidas Ultraboost 23', description: 'Revolutionary running shoes with BOOST midsole technology for endless energy return and a sock-like fit.', price: 12999, originalPrice: 14999, category: 'Sports', brand: 'Adidas', stock: 65, featured: false, ratings: 4.6, numReviews: 1087, images: ['https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400'] },
    ].map(p => ({ ...p, createdBy: admin._id, isActive: true })));

    console.log(`✅ Created ${products.length} products`);
    console.log('✅ Created 2 users (admin + user)');
    console.log('\n📧 Admin Login: admin@shopwave.com / admin123');
    console.log('📧 User Login:  user@shopwave.com / user1234');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedData();
