import React from 'react';
import { FaStar } from 'react-icons/fa';
import { Link } from 'react-router';


const PlantsCard = ({ plant }) => {
  const { plantId, plantName, price, rating, image } = plant;

  return (
    <div className="bg-white shadow-md rounded-2xl overflow-hidden transition-transform transform hover:scale-105 hover:shadow-lg">
      {/* Plant Image */}
      <img
        src={image}
        alt={plantName}
        className="w-full h-70 object-cover"
      />

      {/* Plant Info */}
      <div className="p-4">
        <h3 className="text-xl font-semibold text-green-800">{plantName}</h3>
        <p className="text-gray-600 mt-1">Price: ${price}</p>

        <div className="flex items-center mt-2">
          <FaStar className="text-yellow-400 mr-1" />
          <span className="text-gray-700">{rating}</span>
        </div>

        {/* View Details Button */}
        <div className="mt-4">
          <Link to={`/plants/${plantId}`}>
            <button className="bg-secondary hover:bg-green-700 text-white py-2 px-4 rounded-lg w-full transition-colors">
              View Details
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PlantsCard;
