import asynchandler from "../middlewares/asynchandler.js";
import Category from "../models/categoryModel.js";

const createCategory = asynchandler(async (req, res) => {
  const { name } = req.body;

  // Check if the name is provided
  try{
    if (!name) {
        res.status(400);
        throw new Error("Category name is required");
      }
    
      // Check if the category already exists
      const categoryExists = await Category.findOne({ name });
      if (categoryExists) {
        return res.json("name field is required");
    }
      // Create a new category
      const category = new Category({ name });
    
      // Save the category to the database
      await category.save();
    
      // Send a response with the created category
      res.status(201).json(category);
  }catch(error){
     res.json(error);
  }

});
const updateCategory= asynchandler(async (req, res) => {
     const { name } = req.body;
     const { id } = req.params; 

   try {
    if(id){
      const category_update= await Category.findById(id).exec();
      category_update.name=name;
       const result =await category_update.save();
       res.status(201).json(result);

    }
   } catch (error) {
    throw new Error("there is a erro in updating your Category");

   }
});
const deleteCategory=asynchandler(async(req,res)=>{
   const { id } = req.params; 

   try {
    const deleteCategory=await Category.findByIdAndDelete(id);
    const result = deleteCategory.save();
    if (result) {
        res.json("Category deleted successfully");
    }
    else{
        throw new Error("cant delte the id");
    }
   } catch (error) {
    console.error(error)
    res.status(500).json("error in deleting the category");
   }
});
const getAllCategories=asynchandler(async(req,res)=>{
  try {
   const categories= await Category.find({});
  return  res.status(201).json(categories);
  } catch (error) {
    res.json(error)
  }
});
const getCategory=asynchandler(async(req,res)=>{
    try {
        if (req.params.id) {
         const category=  await Category.findById(req.params.id);
          res.status(201).json(category);
        }
        else {
            throw new Error("cant find the catgory you are looking for");
        }
    } catch (error) {
        res.json(error)

    }
})
export { createCategory,updateCategory,deleteCategory,getAllCategories,getCategory };
