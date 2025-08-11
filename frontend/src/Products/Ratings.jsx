import React from 'react';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

const Ratings = ({ value = 0, text = '', color = 'gray' }) => {
  // Ensure value is a number between 0 and 5
  const ratingValue = Number(value);
  const validValue = Math.max(0, Math.min(ratingValue, 5));

  // Calculate the number of full, half, and empty stars
  const fullStars = Math.floor(validValue);
  const halfStars = validValue - fullStars > 0.5 ? 1 : 0;
  const emptyStar = 5 - fullStars - halfStars;

  // Handle invalid values
  if (isNaN(validValue) || validValue < 0 || validValue > 5) {
    return <div>Error: Invalid rating value</div>;
  }

  return (
    <div className="flex items-center">
      {[...Array(fullStars)].map((_, index) => (
        <FaStar key={index} className={`text-${color} ml-1`} />
      ))}

      {halfStars === 1 && <FaStarHalfAlt className={`text-${color} ml-1`} />}

      {[...Array(emptyStar)].map((_, index) => (
        <FaRegStar key={index} className={`text-${color} ml-1`} />
      ))}

      <span className={`rating-text ml-2 text-${color}`}>
        {text}
      </span>
    </div>
  );
};

export default Ratings;
