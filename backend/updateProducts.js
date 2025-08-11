import mongoose from 'mongoose';
import Product from './models/productsModel.js'; // Adjust the path as needed

// Set strictQuery to false to prepare for the change
mongoose.set('strictQuery', false);

async function updateProducts() {
  try {
    // Connect to MongoDB
    await mongoose.connect('mongodb://127.0.0.1:27017/junaidStore', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 30000, // Increase timeout to 30 seconds
    });
    console.log('Connected to MongoDB');

    // Fetch all products
    const products = await Product.find({});
    
    // Update each product
    for (const product of products) {
      product.numReviews = product.reviews.length;
      await product.save();
    }

    console.log('Update successful');
  } catch (error) {
    console.error('Error updating products:', error);
  } finally {
    // Close MongoDB connection
    await mongoose.connection.close();
  }
}

updateProducts();
