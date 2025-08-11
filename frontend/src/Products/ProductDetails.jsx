import React, { useState } from 'react';
import { useParams } from 'react-router';
import { useGetProductDetailsQuery, useCreateReviewMutation } from '../redux/api/productsApiSlice';
import { useSelector } from 'react-redux';
import { FaStar } from 'react-icons/fa';
import ProductTabs from './ProductTabs.jsx';
import { Link } from 'react-router-dom';
import HeartIcon from './HeartIcon';
import moment from 'moment';
import Ratings from './Ratings.jsx';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/features/cart/cartSlice.js';

import { FaBox, FaClock,
    FaShoppingCart,
    FaStore
 } from 'react-icons/fa';
import ProductRecommendations from '../ProductRecommendations.jsx';
  const ProductDetails = () => {
    const dispatch=useDispatch();
  const { id } = useParams();
  const { data: product, isLoading, error } = useGetProductDetailsQuery(id);
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(0);
  const [qty, setQty] = useState(1);
  const { userInfo } = useSelector((state) => state.auth);
  console.log(userInfo);
  const [createReview, { isLoading: loadingProductReview }] =
    useCreateReviewMutation();
  const addToCartHandler =  (e) => 
  {  
    e.preventDefault()
    
   dispatch(addToCart({...product,qty}))

  }
  const submitHandler = async (e) => {
    e.preventDefault();

    // Check if the user has already reviewed the product
    const alreadyReviewed = product.reviews.some(
      (review) => review.user.toString() === userInfo._id.toString()
    );

    if (alreadyReviewed) {
      alert('You have already reviewed this product');
      return; // Exit the function if already reviewed
    }

    try {
      const result = await createReview({ id, comment, rating }).unwrap();
      console.log('Review submitted:', result);
      setComment('');
      setRating(0);
    } catch (err) {
      console.error('Failed to submit review:', err);
    }
};
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <>
      <div>
        <Link
          to="/"
          className="text-white font-semibold hover:underline ml-[10rem]"
        >
          Go Back
        </Link>
      </div>

      {isLoading ? (
        <Loader />
      ) : error ? (
        <Message variant="danger">
          {error?.data?.message || error.message}
        </Message>
      ) : (
        <>
          <div className="flex flex-wrap relative items-between mt-[2rem] ml-[10rem]">
            <div>
              <img
                src={product.image}
                alt={product.name}
                className="w-full xl:w-[50rem] lg:w-[45rem] md:w-[30rem] sm:w-[20rem] mr-[2rem]"
              />

              <HeartIcon product={product} />
            </div>

            <div className="flex flex-col justify-between">
              <h2 className="text-2xl font-semibold">{product.name}</h2>
              <p className="my-4 xl:w-[35rem] lg:w-[35rem] md:w-[30rem] text-[#B0B0B0]">
                {product.description}
              </p>

              <p className="text-5xl my-4 font-extrabold">$ {product.price}</p>

              <div className="flex items-center justify-between w-[20rem]">
                <div className="one">
                  <h1 className="flex items-center mb-6">
                     <FaClock className="mr-2 text-white" /> Brand:{" "}
                    {product.brand}
                  </h1>
                  <h1 className="flex items-center mb-6 w-[20rem]">
                    <FaClock className="mr-2 text-white" /> Added:{" "}
                    {moment(product.createAt).fromNow()}
                  </h1>
                  <h1 className="flex items-center mb-6">
                    <FaStar className="mr-2 text-white" /> Reviews:{" "}
                    {product.numReviews}
                  </h1>
                </div>

                <div className="two">
                  <h1 className="flex items-center mb-6">
                    <FaStar className="mr-2 text-white" /> Ratings: {rating}
                  </h1>
                  <h1 className="flex items-center mb-6">
                    <FaShoppingCart className="mr-2 text-white" /> Quantity:{" "}
                    {product.quantity}
                  </h1>
                  <h1 className="flex items-center mb-6 w-[10rem]">
                    <FaBox className="mr-2 text-white" /> In Stock:{" "}
                    {product.countInStock}
                  </h1>
                </div>
              </div>

              <div className="flex justify-between flex-wrap">
                <Ratings
                  value={product.rating}
                  text={`${product.numReviews} reviews`}
                />

                {product.countInStock > 0 && (
                  <div>
                    <select
                      value={qty}
                      onChange={(e) => setQty(e.target.value)}
                      className="p-2 w-[6rem] rounded-lg text-black"
                    >
                      {[...Array(product.countInStock).keys()].map((x) => (
                        <option key={x + 1} value={x + 1}>
                          {x + 1}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className="btn-container">
                <button
                  onClick={addToCartHandler}
                  disabled={product.countInStock === 0}
                  className="bg-pink-600 text-white py-2 px-4 rounded-lg mt-4 md:mt-0"
                >
                  Add To Cart
                </button>
              </div>
            </div>

            <div className="mt-[5rem] container flex flex-wrap items-start justify-between ml-[10rem]">
              <ProductTabs
                loadingProductReview={loadingProductReview}
                userInfo={userInfo}
                submitHandler={submitHandler}
                rating={rating}
                setRating={setRating}
                comment={comment}
                setComment={setComment}
                product={product}
              />
                {/* Add ProductRecommendations here */}
                <div className=" mt-10 w-full">
                <h2 className="text-xl font-semibold mb-4">Related Products</h2>
                {/* <ProductRecommendations currentProduct={product} /> */}
              </div>
            </div>
          </div>
        </>
      )}
    </>
    )
};

export default ProductDetails;
