import express from 'express';
import { auth, authisAdmin } from '../middlewares/authmiddleware.js';
// import {createCategory} from "../controllers/categoryController";
import { createCategory,updateCategory,deleteCategory , getAllCategories,getCategory} from '../controllers/categoryController.js';
const router=express.Router();
router.route('/').post(auth,authisAdmin,createCategory);
router.route('/:id').put(auth,authisAdmin,updateCategory);
router.route('/:id').delete(auth,authisAdmin,deleteCategory);
router.route('/categories').get(auth,getAllCategories);
router.route('/:id').get(auth,getCategory);

export default router;