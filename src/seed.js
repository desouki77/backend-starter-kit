const mongoose = require('mongoose');
const config = require('./config/env');
const { connectDatabase } = require('./config/db');
const User = require('./models/User');
const Item = require('./models/Item');

/**
 * Fills the database with sample users and items for local development.
 * Wipes existing users and items first — never runs in production.
 */
async function seed() {
  if (config.nodeEnv === 'production') {
    console.error('Seed is disabled when NODE_ENV=production (would delete data).');
    process.exit(1);
  }

  try {
    await connectDatabase();

    await User.deleteMany({});
    await Item.deleteMany({});
    console.log('Cleared users and items');

    const users = await User.create([
      { name: 'Admin User', email: 'admin@example.com', password: 'password123' },
      { name: 'Demo User', email: 'demo@example.com', password: 'password123' },
    ]);
    console.log(`Created ${users.length} users`);

    const items = await Item.create([
      { name: 'Sample widget', price: 29.99, description: 'A generic starter item with a price.' },
      { name: 'Internal note', description: 'No price — useful for non-commerce examples.' },
      { name: 'Starter kit', price: 99, description: 'Bundle placeholder for demos.' },
    ]);
    console.log(`Created ${items.length} items`);

    console.log('\n--- Login credentials (dev only) ---');
    console.log('  admin@example.com / password123');
    console.log('  demo@example.com  / password123');
    console.log('------------------------------------\n');
  } catch (err) {
    console.error('Seed failed:', err);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
}

seed();
