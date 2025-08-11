import React from 'react';
import { useParams } from 'react-router-dom';
import { useGetRecommendedProductsQuery } from './redux/api/productsApiSlice';
import { Link } from 'react-router-dom';

const ProductRecommendations = () => {
  const { id } = useParams();
  const { data: recommendedProducts, isLoading, isError } = useGetRecommendedProductsQuery(id);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <div>There was an error loading recommendations.</div>;
  }

  return (
    <div className="flex justify-center">
      <div className="max-w-4xl mx-auto p-4">
        <h2 className="text-2xl font-bold mb-4 text-center">Recommended Products</h2>
        <div className="flex overflow-x-auto space-x-4 py-4">
      {recommendedProducts.map((product) => (
        <div key={product._id} className="flex-shrink-0 w-[200px]">
          <Link to={`/product/${product._id}`}>
            <img src={product.image} alt={product.name} className="w-full rounded-lg" />
            <h3 className="text-lg font-semibold mt-2">{product.name}</h3>
            <p className="text-pink-800">${product.price}</p>
          </Link>
        </div>
      ))}
    </div>
      </div>
    </div>
  );
};

export default ProductRecommendations;
