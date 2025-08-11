import mongoose from 'mongoose';
// import Product from '../models/productModel.js'; // Adjust path as per your project structure
// import Product from '../models/productsModel';
import Product from '../models/productsModel.js';
const addBarcodesToExistingProducts = async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/junaidStore', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    const products = await Product.find();
    for (const product of products) {
      if (!product.barcode) {
        product.barcode = `product-${Date.now()}-${product._id}`;
        await product.save();
      }
    }

    console.log('Barcodes added successfully.');
    process.exit();
  } catch (error) {
    console.error('Error updating products:', error);
    process.exit(1);
  }
};

addBarcodesToExistingProducts();
