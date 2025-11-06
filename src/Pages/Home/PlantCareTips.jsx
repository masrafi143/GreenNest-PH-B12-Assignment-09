import React from "react";
import { FaTint, FaSun, FaLeaf } from "react-icons/fa";

const PlantCareTips = () => {
  return (
    <section className="pb-10 px-6 md:px-12 bg-primary">
      <h2 className="text-3xl font-bold text-green-800 text-center mb-10">
        Plant Care Tips
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {/* Watering */}
        <div className="bg-green-50 rounded-2xl shadow-md hover:shadow-lg p-6 text-center transition-all duration-300">
          <div className="flex justify-center mb-4">
            <FaTint className="text-green-600 text-3xl" />
          </div>
          <h3 className="text-xl font-semibold text-green-700 mb-2">
            Watering
          </h3>
          <p className="text-gray-700">
            Keep soil moist but not soggy. Water when the top inch feels dry.
          </p>
        </div>

        {/* Sunlight */}
        <div className="bg-amber-50 rounded-2xl shadow-md hover:shadow-lg p-6 text-center transition-all duration-300">
          <div className="flex justify-center mb-4">
            <FaSun className="text-yellow-500 text-3xl" />
          </div>
          <h3 className="text-xl font-semibold text-green-700 mb-2">
            Sunlight
          </h3>
          <p className="text-gray-700">
            Place plants near windows for indirect light. Avoid direct harsh
            sunlight.
          </p>
        </div>

        {/* Fertilizing */}
        <div className="bg-lime-50 rounded-2xl shadow-md hover:shadow-lg p-6 text-center transition-all duration-300">
          <div className="flex justify-center mb-4">
            <FaLeaf className="text-green-700 text-3xl" />
          </div>
          <h3 className="text-xl font-semibold text-green-700 mb-2">
            Fertilizing
          </h3>
          <p className="text-gray-700">
            Use mild organic fertilizer once a month to keep your plants
            thriving.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PlantCareTips;
