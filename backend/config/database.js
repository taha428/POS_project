require('dotenv').config();
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mern-pos';
    
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000,
    });
    
    console.log('✓ MongoDB connected successfully');
  } catch (error) {
    console.error('⚠ MongoDB connection failed:', error.message);
    console.log('⚠ Application will run without database. Please install MongoDB or use MongoDB Atlas.');
    console.log('⚠ Download MongoDB from: https://www.mongodb.com/try/download/community');
  }
};

module.exports = connectDB;
