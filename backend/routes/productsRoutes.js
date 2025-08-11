import express from 'express';
import { auth, authisAdmin } from '../middlewares/authmiddleware.js';
import formidable from 'express-formidable';
import {   addProduct,
    updateProductDetails,
    removeProduct,
    fetchProducts,
    fetchProductById,
    fetchAllProducts,
    addProductReview,
    fetchTopProducts,
    fetchNewProducts
    ,filterProducts,
    recommendedProducts, } from '../controllers/productsController.js';

const router = express.Router();

router.route("/").post(auth, authisAdmin, formidable(), addProduct);
router.route("/topproducts").get(fetchTopProducts);;
router.route("/newproducts").get(fetchNewProducts);;
router.route("/:id").put(auth, authisAdmin, formidable(), updateProductDetails);
router.route("/:id").delete(auth, authisAdmin, removeProduct);
router.route("/allproducts").get(fetchAllProducts);
router.route("/:id/reviews").post(auth, addProductReview); // Ensure this route is correct
router.route("/:id").get(fetchProductById);
router.route("/filtered-products").post(filterProducts);
router.route("/recommendedProducts/:id").get(recommendedProducts);
// router.route("/stripe-sessions-checkout").get(createOrder);
router.route("/").get(fetchProducts);

export default router;
