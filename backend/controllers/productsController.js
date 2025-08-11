import asyncHandler from "../middlewares/asynchandler.js";
import Product from "../models/productsModel.js";
const addProduct = asyncHandler(async (req, res) => {
  try {
    const { name, description, price, category, quantity, brand,barcode } = req.fields;
    const { image } = req.files; // Use req.files to access uploaded file

    // Validation
    if (!name) return res.json({ error: "Name is required" });
    if (!brand) return res.json({ error: "Brand is required" });
    if (!description) return res.json({ error: "Description is required" });
    if (!price) return res.json({ error: "Price is required" });
    if (!category) return res.json({ error: "Category is required" });
    if (!quantity) return res.json({ error: "Quantity is required" });
    if (!barcode) return res.json({ error: "barcode is required" });
    if (!image) return res.json({ error: "Image is required" }); // Ensure image is provided

    const product = new Product({ 
      ...req.fields,
      image: image.path // Assign the uploaded image path
    });

    await product.save();
    res.json(product);
  } catch (error) {
    console.error(error);
    res.status(400).json(error.message);
  }
});

const updateProductDetails = asyncHandler(async (req, res) => {
  try {
    const { name, description, price, category, quantity, brand } = req.fields;

    // Validation
    switch (true) {
      case !name:
        return res.json({ error: "Name is required" });
      case !brand:
        return res.json({ error: "Brand is required" });
      case !description:
        return res.json({ error: "Description is required" });
      case !price:
        return res.json({ error: "Price is required" });
      case !category:
        return res.json({ error: "Category is required" });
      case !quantity:
        return res.json({ error: "Quantity is required" });
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { ...req.fields },
      { new: true }
    );

    await product.save();

    res.json(product);
  } catch (error) {
    console.error(error);
    res.status(400).json(error.message);
  }
});

const removeProduct = asyncHandler(async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    res.json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
});

async function addSoldFieldToExistingProducts() {
  try {
    const result = await Product.updateMany(
      { sold: { $exists: false } }, // Match documents that don't have the 'sold' field
      { $set: { sold: 0 } } // Add 'sold' field with a default value of 0
    );
    console.log(`Updated ${result.modifiedCount} documents`);
  } catch (error) {
    console.error('Error updating products:', error);
  }
}

addSoldFieldToExistingProducts();

const fetchProducts = asyncHandler(async (req, res) => {
  try {
    const pageSize = 6;

    const keyword = req.query.keyword
      ? {
          name: {
            $regex: req.query.keyword,
            $options: "i",
          },
        }
      : {};

    const count = await Product.countDocuments({ ...keyword });
    const products = await Product.find({ ...keyword }).limit(pageSize);

    res.json({
      products,
      page: 1,
      pages: Math.ceil(count / pageSize),
      hasMore: false,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server Error" });
  }
});

const fetchProductById = asyncHandler(async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      return res.json(product);
    } else {
      res.status(404);
      throw new Error("Product not found");
    }
  } catch (error) {
    console.error(error);
    res.status(404).json({ error: "Product not found" });
  }
});

const fetchAllProducts = asyncHandler(async (req, res) => {
  try {
    const products = await Product.find({})
      .populate("category")
      .limit(12)
      .sort({ createAt: -1 });

    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server Error" });
  }
});

const addProductReview = asyncHandler(async (req, res) => {
    try {
      const { rating, comment } = req.body;
      const product = await Product.findById(req.params.id);
  
      if (product) {
        const alreadyReviewed = product.reviews.find(
          (r) => r.user.toString() === req.user._id.toString()
        );
  
        if (alreadyReviewed) {
          res.status(400);
          throw new Error("Product already reviewed");
        }
  
        const review = {
          name: req.user.username,
          rating: Number(rating), // Ensure rating is a number
          comment,
          user: req.user._id,
        };
  
        product.reviews.push(review);
  
        product.numReviews = product.reviews.length;
  
        // Calculate the average rating
        const totalRating = product.reviews.reduce((acc, item) => {
          const ratingValue = Number(item.rating); // Convert rating to number
          console.log(`Adding rating: ${ratingValue}`); // Debugging
          return acc + ratingValue;
        }, 0);
        
        console.log(`Total rating: ${totalRating}`); // Debugging
  
        const averageRating = product.reviews.length > 0 ? totalRating / product.reviews.length : 0;
  
        console.log(`Average rating: ${averageRating}`); // Debugging
  
        // Update the product's rating
        product.rating = averageRating;
  
        await product.save();
        res.status(201).json({ message: "Review added" });
  
      } else {
        res.status(404);
        throw new Error("Product not found");
      }
    } catch (error) {
      console.error(error);
      res.status(400).json({ message: error.message });
    }
  });
  
  
const fetchTopProducts = asyncHandler(async (req, res) => {
  try {
    const products = await Product.find({}).sort({ rating: -1 }).limit(4);
    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(400).json(error.message);
  }
});

const fetchNewProducts = asyncHandler(async (req, res) => {
  try {
    const products = await Product.find().sort({ _id: -1 }).limit(5);
    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(400).json(error.message);
  }
});
// const filterProducts = asyncHandler(async (req, res) => {
//   try {
//     // Extracting checked and radio from the request body
//     const { checked = [], radio = [] } = req.body;

//     // Log the incoming data for debugging
//     console.log("Received checked categories:", checked);
//     console.log("Received price range:", radio);

//     // Prepare the query arguments (args) based on checked and radio
//     let args = {};

//     // Apply category filter if checked is not empty
//     if (checked.length > 0) {
//       args.category = { $in: checked }; // Use $in for array matching
//       console.log("Category filter applied:", args.category);
//     } else {
//       console.log("No category filter applied.");
//     }

//     // Apply price range filter if radio is provided
//     if (radio.length) {
//       args.price = { $gte: radio[0], $lte: radio[1] };
//       console.log("Price filter applied:", args.price);
//     } else {
//       console.log("No price filter applied.");
//     }

//     // Execute the query with the constructed arguments
//     const products = await Product.find(args);
//     console.log("Products fetched:", products);

//     // Return the filtered products
//     res.json(products);

//   } catch (error) {
//     console.error("Error during product filtering:", error);
//     res.status(500).json({ error: "Server Error" });
//   }
// });

// const filterProducts=asyncHandler(async(req,res)=>{
//    try{
//     const {checked,radio}=req.body;
//    let args={};
//    if (checked.length > 0) args.category = checked;
//    console.log("checked",checked);
//     if (radio.length) args.price = { $gte: radio[0], $lte: radio[1] };
//     console.log("args",args.price);
//     const products = await Product.find(args);
//     console.log("products",products);
//     res.json(products);
//   } catch (error) {
//         console.error(error);
//         res.status(500).json({ error: "Server Error" });
//    } 
// })
const filterProducts = asyncHandler(async (req, res) => {
  try {
    // Destructuring checked and radio arrays from the request body
    const { checked, radio } = req.body;

    // Debugging logs to check the content of the checked and radio arrays
    console.log('Checked:', checked); 
    console.log('Radio:', radio);

    // Initializing the matchStage object for filtering
    let matchStage = {};

    // Check if the 'checked' array has any values
    if (checked.length > 0) {
      matchStage.category = { $in: checked }; // Filter products by categories in 'checked'
    }

    // Check if the 'radio' array has values for price range
    if (radio.length) {
      matchStage.price = { $gte: radio[0], $lte: radio[1] }; // Filter by price range
    }

    // Debugging log to check the matchStage object before the aggregation
    console.log("Match Stage:", matchStage);

    // Running the aggregation query on the Product model
    const products = await Product.aggregate([
      { $match: matchStage }, // Apply the match stage (filters)
      { $sort: { price: 1 } }, // Sort by price (optional, can remove if not needed)
    ]);

    // Debugging log to see the products returned from the aggregation
    console.log("Products:", products);

    // Sending the filtered products as JSON in the response
    res.json(products);
  } catch (error) {
    // Catch any errors and log them
    console.error("Error:", error);
    res.status(500).json({ error: "Server Error" });
  }
});

const recommendedProducts=asyncHandler(async(req,res)=>{

  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).send("Product not found");

    const recommendations = await Product.find({
      _id: { $ne: product._id }, // Exclude current product
      category: product.category,
    }).limit(5); // Limit the number of recommendations

    res.send(recommendations);
  } catch (error) {
    res.status(500).send("Server error");
  }
});

// const filterProducts = asyncHandler(async (req, res) => {
//   try {
//     const { checked, radio } = req.body;

//     let args = {};
//     if (checked.length > 0) args.category = checked;
//     if (radio.length) args.price = { $gte: radio[0], $lte: radio[1] };

//     const products = await Product.find(args);
//     res.json(products);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: "Server Error" });
//   }
// });

export {
  addProduct,
  updateProductDetails,
  removeProduct,
  fetchProducts,
  fetchProductById,
  fetchAllProducts,
  addProductReview,
  fetchTopProducts,
  fetchNewProducts,
  filterProducts,
  recommendedProducts
};