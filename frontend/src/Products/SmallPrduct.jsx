import React from 'react';
import { Link } from 'react-router-dom';

const SmallProduct = ({ product }) => {
  return (
    <div className='w-[20rem] ml-[2rem] p-3'>
      <div className='relative'>
        <img src={product.image} alt={product.name} className='h-auto rounded' />
        <div className='p-54'>
          <Link to={`/product/${product._id}`}>{product.name}
          <h1 className='flex justify-between items-center'>
            
            <span className='bg-pink-100 text-pink-800 text-sm font-mediummr-2 px-2.5 py-0.5 rounded-full dark:bg-oink-900 dark:text-pink-300'>
        ${product.price}
            </span>
            </h1></Link>
        </div>
      </div>
    </div>
  );
};

export default SmallProduct;