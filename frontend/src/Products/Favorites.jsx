import React from 'react';
import { useSelector } from 'react-redux';
import { selectFavoriteProduct } from '../redux/features/favourites/favouritesSlice';
import Product from './Product';

const Favorites = () => {
const favProducts=useSelector((state) => state.favorites);
  return (
    <div className="ml-[10rem]">
      <h1 className="text-lg font-bold ml-[3rem] mt-[3rem]">
        FAVORITE PRODUCTS
      </h1>

      <div className="flex flex-wrap">
        {favProducts.length === 0 ? (
          <p>No favorite products</p>
        ) : (
            favProducts.map((product) => (
            <Product key={product._id} product={product} />
          ))
        )}
      </div>
    </div>
  );
};

export default Favorites;
