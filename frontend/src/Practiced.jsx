import React, { useState, useEffect } from 'react';

function Practiced() {
  const [cartItems, setCartItems] = useState([
    // Example cart items
    { id: 1, name: 'Item 1', price: 30, qty: 2 },
    { id: 2, name: 'Item 2', price: 50, qty: 1 },
  ]);

  const [cartTotals, setCartTotals] = useState({
    itemsPrice: 0,
    shippingPrice: 0,
    taxPrice: 0,
    totalPrice: 0,
  });

  const addDecimals = (num) => {
    return Number(num).toFixed(2);
  };

  const updateCart = () => {
    const itemsPrice = addDecimals(
      cartItems.reduce((acc, item) => acc + item.price * item.qty, 0)
    );

    const shippingPrice = addDecimals(itemsPrice > 100 ? 0 : 10);
    const taxPrice = addDecimals(Number(0.15 * itemsPrice).toFixed(2));
    const totalPrice = addDecimals(
      Number(itemsPrice) + Number(shippingPrice) + Number(taxPrice)
    );

    setCartTotals({ itemsPrice, shippingPrice, taxPrice, totalPrice });

    // Save the cart to localStorage
    localStorage.setItem('practice', JSON.stringify(cartItems));
  };

  useEffect(() => {
    updateCart();
  }, [cartItems]);

  return (
    <div className='flex justify-center'>
      <h2>Cart</h2>
      {/* Cart Items List */}
      <div>
        {cartItems.map((item) => (
          <div key={item.id}>
            <p>{item.name}</p>
            <p>
              {item.qty} x ${item.price}
            </p>
          </div>
        ))}
      </div>
      {/* Cart Totals */}
      <div>
        <p>Items Price: ${cartTotals.itemsPrice}</p>
        <p>Shipping Price: ${cartTotals.shippingPrice}</p>
        <p>Tax Price: ${cartTotals.taxPrice}</p>
        <p>Total Price: ${cartTotals.totalPrice}</p>
      </div>
    </div>
  );
}

export default Practiced;
