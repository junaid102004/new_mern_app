// // Function to retrieve cart items from local storage

//   // Function to add an item to the cart
//   export const AddToCart = (product) => {
//     const cart = selectaCrtItems();
//     const existingCartItem = cart.some((item) => item._id === product._id);
  
//     if (!existingCartItem) {
//       cart.push(product);
//       localStorage.setItem('cartedd', JSON.stringify(cart));
//     } else {
//       console.log('Item already in cart');
//     }
  
//     return cart;
//   };
//   export const selectaCrtItems = () => {
//     const cart = localStorage.getItem('cartedd');
//     return cart ? JSON.parse(cart) : [];
//   };
  