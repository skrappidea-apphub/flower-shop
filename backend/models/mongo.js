// MongoDB Connection Example (replace JSON store when ready)
// Uncomment and use when you have a MongoDB URI

/*
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/bloomify');
    console.log('MongoDB Connected');
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  }
};

module.exports = connectDB;
*/

// Current: JSON file store (easy to migrate to MongoDB)
// To switch: create Mongoose models and replace getStore/saveStore calls

module.exports = {
  // Placeholder for future MongoDB models
  User: null,
  Product: null,
  Order: null
};