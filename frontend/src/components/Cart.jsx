import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FaTrash } from 'react-icons/fa';
import { removeFromCart, addToCart } from '../redux/features/cart/cartSlice';

const Cart = () => {
    const dispatch = useDispatch();
    const cart = useSelector((state) => state.cart);
    const navigate = useNavigate();

    const handleremove = (id) => {
        dispatch(removeFromCart(id));
    };

    const checkoutHandler = () => {
        navigate("/login?redirect=/shipping");
    };

    const addToCartHandler = (product, qty) => {
        dispatch(addToCart({ ...product, qty }));
    };

    const { cartItems } = cart;

    return (
        <div className='container flex justify-around items-start flex wrap mx-auto'>
            {cartItems.length === 0 ? (
                <div>
                    Your cart is empty
                    <Link to={"/shop"}>Go Back</Link>
                </div>
            ) : (
                <>
                    <div className='flex flex-col w-[80%]'>
                        <h1 className="text-2xl font-semibold mb-4">Shopping Cart</h1>
                        {cartItems.map((product) => {
                            const options = [];
                            // Use a `for` loop to populate the options array
                            for (let k = 1; k <= product.countInStock; k++) {
                                options.push(
                                    <option key={k} value={k}>
                                        {k}
                                    </option>
                                );
                            }

                            return (
                                <div key={product._id} className='flex items-center mb-[1rem] pb-2'>
                                    <div className='w-[5rem] h-[5rem]'>
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className='w-full h-full object-cover rounded'
                                        />
                                    </div>
                                    <div className='flex-1 ml-4'>
                                        <Link to={`/product/${product._id}`} className='text-pink-500'>
                                            {product.name}
                                        </Link>
                                        <div className='mt-2 text-white'>{product.brand}</div>
                                        <div className='mt-2 text-white'>{product.price}</div>
                                    </div>
                                    <div className='w-24'>
                                        <select
                                            className="w-full p-1 border rounded text-black"
                                            value={product.qty}
                                            onChange={(e) =>
                                                addToCartHandler(product, Number(e.target.value))
                                            }
                                        >
                                            {options}
                                        </select>
                                    </div>
                                    <div>
                                        <button
                                            onClick={() => handleremove(product._id)}
                                            className='text-red-500 mr-[5rem]'
                                        >
                                            <FaTrash className="ml-[1rem] mt-[.5rem]" />
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                        <div className='mt-8 w-[40rem]'>
                            <div className='p-4 rounded-lg'>
                                <h2 className='text-xl font-semibold'>
                                    Items ({cartItems.reduce((acc, item) => acc + item.qty, 0)})
                                </h2>
                                <button
                                    className="bg-pink-500 mt-4 py-2 px-4 rounded-full text-lg w-full"
                                    disabled={cartItems.length === 0}
                                    onClick={checkoutHandler}
                                >
                                    Proceed To Checkout
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="text-right mt-4 text-white">
                        Total: {cartItems
                            .reduce((acc, item) => acc + item.qty * item.price, 0)
                            .toFixed(2)}
                    </div>
                </>
            )}
        </div>
    );
};

export default Cart;
  {/* {[...Array(product.countInStock).keys()].map((k) => <option key={k + 1} value={k + 1}>
                                    {k + 1}
                                </option>)} */}