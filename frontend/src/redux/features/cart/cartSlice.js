import { createSlice } from "@reduxjs/toolkit";
import { updateCart } from "../../../Utils/cart";

const initialState = localStorage.getItem("cart")
  ? JSON.parse(localStorage.getItem("cart"))
  : { cartItems: [], shippingAddress: [], paymentMethod: "Paypal" };

const cartSlice = createSlice({
  name: "cart",
  initialState: initialState,
  reducers: {
    addToCart: (state, action) => {
      const { user, rating, comment, numReviews, ...item } = action.payload;
      const existingItem = state.cartItems.find((x) => x._id === item._id);
      if (existingItem) {
        state.cartItems = state.cartItems.map((x) =>
          x._id === item._id ? { ...x, ...item } : x,
        );
      } else {
        state.cartItems.push(item);
      }
   console.log(state.cartItems)
      // Ensure to update cart totals after mutation
      return updateCart(state); // Call updateCart without returning
    },             
    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter((x) => x._id !== action.payload);
   
      updateCart(state); // Call updateCart without returning
    },
    saveShippingAddress: (state, action) => {
        state.shippingAddress = action.payload;
        localStorage.setItem("cart", JSON.stringify(state));
      },
  
      savePaymentMethod: (state, action) => {
        state.paymentMethod = action.payload;
        localStorage.setItem("cart", JSON.stringify(state));
      },
  
      clearCartItems: (state, action) => {
        state.cartItems = [];
        localStorage.setItem("cart", JSON.stringify(state));
      },
  
      resetCart: (state) => (state = initialState)
  },
});

export const { addToCart, removeFromCart ,savePaymentMethod,saveShippingAddress,clearCartItems} = cartSlice.actions;
export const selectCartItems = (state) => state.cart.cartItems; // Ensure to access cartItems directly
export default cartSlice.reducer;
