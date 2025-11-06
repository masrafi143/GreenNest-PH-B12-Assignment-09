import React from "react";
import { FaShoppingCart, FaStar } from "react-icons/fa";

const PlantDetailsCard = ({ plant }) => {
const { plantName, category, price, rating, availableStock, careLevel, description, image, providerName } = plant;

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden grid md:grid-cols-2 gap-6 items-center p-6">
      {/* Image Section */}
      <div className="flex justify-center">
        <img
          src={image}
          alt={plantName}
          className="w-full rounded-xl object-cover"
        />
      </div>

      {/* Details Section */}
      <div className="space-y-3">
        <h2 className="text-3xl font-bold text-green-700">{plantName}</h2>

        <p className="text-gray-700">
          <span className="font-semibold">Category:</span> {category}
        </p>
        <p className="text-gray-700">
          <span className="font-semibold">Care Level:</span> {careLevel}
        </p>
        <p className="text-gray-700">
          <span className="font-semibold">Stock:</span> {availableStock} left
        </p>

        <p className="text-gray-700 flex items-center">
          <span className="font-semibold mr-1">Rating:</span> {rating}
          <FaStar className="text-yellow-400 ml-1" />
        </p>

        <p className="text-lg font-semibold text-green-600">${price}</p>

        <p className="text-gray-600 leading-relaxed">
          {description}
        </p>

        <p className="text-sm text-gray-500 italic">
          Provider: {providerName}
        </p>

        <button className="flex items-center justify-center gap-2 mt-4 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-full">
          <FaShoppingCart /> Buy Now
        </button>
      </div>
    </div>
  );
};

export default PlantDetailsCard;
