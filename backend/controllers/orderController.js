import asynchandler from "../middlewares/asynchandler.js";
import Order from "../models/ordersModel.js";
import Product from "../models/productsModel.js";
import Stripe from "stripe"; // Use import instead of require

import { getIo } from "../socket.js";
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY); // Instantiate Stripe with your secret key
const createOrder = asynchandler(async (req, res) => {
  try {
    const { orderItems, shippingAddress, paymentMethod } = req.body;

    // Check if order items exist
    if (!orderItems || orderItems.length === 0) {
      res.status(400);
      throw new Error("No order items found");
    }

    // Fetch products from the database
    const productIds = orderItems.find((item) => item._id);
    const itemsFromDb = await Product.find({ _id: { $in: productIds } });

    if (itemsFromDb.length !== orderItems.length) {
      res.status(400);
      throw new Error("Some products in the order were not found in the database.");
    }

    // Validate and process order items
    const dbItems = orderItems.map((itemFromClient) => {
      const matchingProduct = itemsFromDb.find(
        (itemFromDb) => itemFromDb._id.toString() === itemFromClient._id
      );

      if (!matchingProduct) {
        throw new Error(`Product not found for ID: ${itemFromClient._id}`);
      }

      if (matchingProduct.countInStock < itemFromClient.qty) {
        throw new Error(
          `Insufficient stock for product: ${matchingProduct.name} (Requested: ${itemFromClient.qty}, Available: ${matchingProduct.countInStock})`
        );
      }

      // Deduct stock and increment sold count
      matchingProduct.countInStock -= itemFromClient.qty;
      matchingProduct.sold += itemFromClient.qty;

      // Emit stock notification if stock is below threshold
      if (matchingProduct.countInStock <= 0) {
        const io = getIo();  // Access the io instance
        if (io) {
          io.emit('newOrder', { message: 'New order created!' });
        }
      
        io.emit("stockNotification", {
          productId: matchingProduct._id,
          name: matchingProduct.name,
          message: `Stock for ${matchingProduct.name} is over!`,
        });
      }

      return {
        ...itemFromClient,
        product: itemFromClient._id,
        price: matchingProduct.price, // Use price from DB
      };
    });

    // Save updated stock and sold counts
    await Promise.all(itemsFromDb.map((product) => product.save()));

    // Calculate prices
    const itemsPrice = dbItems.reduce((acc, item) => acc + item.price * item.qty, 0);
    const shippingPrice = itemsPrice > 100 ? 10 : 0;
    const taxPrice = +(itemsPrice * 0.15).toFixed(2);
    const totalPrice = +(itemsPrice + taxPrice + shippingPrice).toFixed(2);

    // Create the order
    const order = new Order({
      orderItems: dbItems,
      user: req.user._id,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
    });

    const savedOrder = await order.save();

    // Create Stripe payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(totalPrice * 100), // Convert to cents
      currency: "usd",
      payment_method_types: ["card"],
      metadata: { order_id: savedOrder._id.toString() },
    });

    res.status(201).json({
      order: savedOrder,
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error) {
    console.error("Error in createOrder:", error);
    res.status(500).json({ message: error.message });
  }
});

const getAllOrders = async (req, res) => {
    try {
      const orders = await Order.find({}).populate("user", "id username");
      res.json(orders);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  };
  const getUserOrders=asynchandler(async(req,res)=>{
    try {
     const result=   await Order.find({user:req.user._id}).populate("user");
        res.status(201).json(result);
        
    } catch (error) {
        console.log(error);
        res.json(error)
    }
  });
  const getTotalOrders=asynchandler(async(req,res)=>{
    try {
        const result=await Order.countDocuments();
        res.status(201).json(result);
        
    } catch (error) {
        console.log(error);
        res.status(401).json(error)
    }
  });
  const totalSales=asynchandler(async(req,res)=>{
     try {
        const result =await Order.find();
        const sales=result.reduce((acc,sales)=>acc+sales.totalPrice,0) ;
        res.json(sales);
        
     } catch (error) {
        console.log(error);
        res.status(401).json(error);
     }
  })
const salesByDate=asynchandler(async(req,res)=>{
   try {
    const result=await Order.aggregate([{
        $match:{
          isPaid:true
        },
    },{$group:{
        _id: {
            $dateToString: { format: "%Y-%m-%d", date: "$paidAt" },
          },
          totalSales: { $sum: "$totalPrice" },
    }}]);
    res.json(result);
   } catch (error) {
    console.log(error);
    res.status(404).json(error);
   }
});
const orderById=asynchandler(async(req,res)=>{
    try {
      const result=  await Order.findById(req.params.id).populate("user","  username email");
      res.status(201).json(result)
    } catch (error) {
        console.log(error)
        res.status(404).json(error);
    }
});

const markOredrAsPaid=asynchandler(async(req,res)=>{
    const order = await Order.findById(req.params.id);
    if (order) {
        order.isPaid = true;
        order.paidAt = Date.now();
        order.paymentResult = {
            id: req.body.id,
            status: req.body.status,
            update_time: req.body.update_time,
            email_address: req.body.email_address,
        };

        const updatedOrder = await order.save();
        res.json(updatedOrder);
    } else {
        res.status(404);
        throw new Error('Order not found');
    }
});

const markOrderAsDelivered=asynchandler(async(req,res)=>{
    try {
        const order=await Order.findById(req.params.id);
        if(order){
        order.isDelivered="true";
        order.deliveredAt = Date.now();
        const updatedOrder = await order.save();
        res.json(updatedOrder);
      } else {
        res.status(404);
        throw new Error("Order not found");
      }
        
    } catch (error) {
        console.log(error);
        res.status.json(error);
    }
})
export {
    createOrder,
    getUserOrders,
    getAllOrders,
    getTotalOrders,
    totalSales,
    salesByDate,
    orderById,
    markOredrAsPaid,
    markOrderAsDelivered,
}
// }  const createOrder = asynchandler(async (req, res) => {
//     try {
//         const { orderItems, shippingAddress, paymentMethod } = req.body;

//         if (orderItems && orderItems.length === 0) {
//             res.status(400);
//             throw new Error("No order items found");
//         }

//         const catchPrices = (orderItems) => {
//             const itemsPrice = orderItems.reduce((acc, item) => acc + item.price * item.qty, 0);

//             if (isNaN(itemsPrice)) {
//                 throw new Error("Items price calculation failed");
//             }

//             const shippingPrice = itemsPrice > 100 ? 10 : 0;
//             const taxPrice = (itemsPrice * 0.15).toFixed(2);
//             const totalPrice = (parseFloat(taxPrice) + itemsPrice + shippingPrice).toFixed(2);

//             return {
//                 itemsPrice,
//                 shippingPrice,
//                 taxPrice,
//                 totalPrice
//             };
//         };

//         const itemsFromDb = await Product.find({ _id: { $in: orderItems.map((x) => x._id) } });
//         const dbItems = orderItems.map((itemsFromClient) => {
//             const matchingProduct = itemsFromDb.find((itemsFromDb) => itemsFromDb._id.toString() === itemsFromClient._id);

//             if (!matchingProduct) {
//                 res.status(400);
//                 throw new Error("No products found in the database");
//             }

//             return {
//                 ...itemsFromClient,
//                 product: itemsFromClient._id,
//                 price: matchingProduct.price,
//                 _id: undefined
//             };
//         });

//         const { itemsPrice, taxPrice, shippingPrice, totalPrice } = catchPrices(orderItems);
//         const order = new Order({
//             orderItems: dbItems,
//             user: req.user._id,
//             shippingAddress,
//             paymentMethod,
//             itemsPrice,
//             taxPrice,
//             shippingPrice,
//             totalPrice
//         });

//         // Save the order and return it in the response
//         const savedOrder = await order.save();
//         res.status(201).json(savedOrder);
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ message: error.message });
//     }
// });
// Key Changes:
// Await the order.save() Call: Ensure the order is saved before sending the response.
// Improved Error Handling: Added res.status(500) for server errors and used console.error() for better debugging.
// Response Structure: Directly return the savedOrder in the response.
// Frontend Adjustment:
// Ensure that your frontend handles the response properly:

// javascript
// Copy code
// const placeOrderHandler = async () => {
//     try {
//         const res = await createOrder({
//             orderItems: cart.cartItems,
//             shippingAddress: cart.shippingAddress,
//             paymentMethod: cart.paymentMethod,
//             itemsPrice: cart.itemsPrice,
//             shippingPrice: cart.shippingPrice,
//             taxPrice: cart.taxPrice,
//             totalPrice: cart.totalPrice,
//         }).unwrap();

//         if (res && res._id) {
//             dispatch(clearCartItems());
//             navigate(`/order/${res._id}`);
//         } else {
//             console.error('Order ID not found in response:', res);
//         }
//     } catch (error) {
//         console.error('Order Error:', error);
//     }
// };
// const createOrder = asynchandler(async (req, res) => {
//     try {
//         const { orderItems, shippingAddress, paymentMethod } = req.body;
//         if (orderItems && orderItems.length === 0) {
//             res.status(400)
//             throw new Error("no order items found");

//         }
//         const catchPrices = (orderItems) => {
//             // Calculate the total price of the items
//             const itemsPrice = orderItems.reduce((acc, item) => acc + item.price * item.qty, 0);

//             // Ensure that itemsPrice is a valid number before using it
//             if (isNaN(itemsPrice)) {
//                 throw new Error("Items price calculation failed");
//             }

//             // Calculate shipping price based on the total items price
//             const shippingPrice = itemsPrice > 100 ? 10 : 0;

//             // Calculate tax price and ensure it is a valid number
//             const taxPrice = (itemsPrice * 0.15).toFixed(2);

//             // Calculate total price by adding items price, shipping price, and tax price
//             const totalPrice = (parseFloat(taxPrice) + itemsPrice + shippingPrice).toFixed(2);

//             // Return the calculated prices
//             return {
//                 itemsPrice,
//                 shippingPrice,
//                 taxPrice,
//                 totalPrice
//             };
//         };


//         const itemsFromDb = await Product.find({ _id: { $in: orderItems.map((x) => x._id) } })
//         const dbItems = orderItems.map((itemsFromClient) => {
//             const matchingProduct = itemsFromDb.find((itemsFromDb) => itemsFromDb._id.toString() === itemsFromClient._id)
//             if (!matchingProduct) {
//                 res.status(400);
//                 res.json("no products fpund in the db")
//             }
//             return {
//                 ...itemsFromClient,
//                 product: itemsFromClient._id,
//                 price: matchingProduct.price,
//                 _id: undefined
//             }
//         })
//         const { itemsPrice, taxPrice, shippingPrice, totalPrice } = catchPrices(orderItems);
//         const order = new Order({
//             orderItems: dbItems,
//             user: req.user._id,
//             shippingAddress,
//             paymentMethod,
//             itemsPrice,
//             taxPrice,
//             shippingPrice,
//             totalPrice
//         })
//         const saveOrder = order.save();
//         res.status(201).json(saveOrder);
//     } catch (error) {
//         console.log(error)
//     }
// });