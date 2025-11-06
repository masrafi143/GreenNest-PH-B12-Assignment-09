import React, { useEffect, useState } from "react";
import { FaLeaf, FaWater, FaSun, FaSeedling } from "react-icons/fa";

const PlantOfTheWeek = () => {
  const [plant, setPlant] = useState(null);

  // Fetch data from public/plantsData.json
  useEffect(() => {
    fetch("/plantsData.json")
      .then((res) => res.json())
      .then((data) => {
        // You can change plantId here to display another one
        const selectedPlant = data.find((p) => p.plantId === 2); // Snake Plant
        setPlant(selectedPlant);
      })
      .catch((error) => console.error("Error fetching plant data:", error));
  }, []);

  if (!plant) {
    return (
      <div className="text-center py-10 text-gray-500 font-medium">
        No Plant of the Week Available...
      </div>
    );
  }

  return (
    <section className="py-16 bg-[#f7fee7] from-green-50 to-green-100 text-gray-800">
      <div className="w-11/12 md:w-10/12 mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-green-700 mb-8 flex justify-center items-center gap-2">
          🌿 Plant of the Week
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center bg-white rounded-2xl shadow-lg p-6 md:p-10 hover:shadow-xl transition-all duration-300">
          {/* Left: Plant Image */}
          <div className="overflow-hidden rounded-xl">
            <img
              src={plant.image}
              alt={plant.plantName}
              className="rounded-xl hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Right: Plant Info */}
          <div className="text-left space-y-5">
            <h3 className="text-2xl font-bold text-green-700">
              {plant.plantName}
            </h3>
            <p className="text-gray-600 leading-relaxed">{plant.description}</p>

            <div className="mt-6 space-y-1">
              <p>
                <span className="font-semibold text-green-700">Category:</span>{" "}
                {plant.category}
              </p>
              <p>
                <span className="font-semibold text-green-700">Care Level:</span>{" "}
                {plant.careLevel}
              </p>
              <p>
                <span className="font-semibold text-green-700">Price:</span> $
                {plant.price}
              </p>
              <p>
                <span className="font-semibold text-green-700">Provider:</span>{" "}
                {plant.providerName}
              </p>
            </div>

            {/* Static Care Tips */}
            <h4 className="text-lg font-semibold mt-4 text-green-700">
              🌤️ Care Tips:
            </h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-3 bg-green-50 p-2 rounded-lg">
                <FaSun className="text-green-600 text-xl" />
                <span>Place it in bright, indirect sunlight.</span>
              </li>
              <li className="flex items-center gap-3 bg-green-50 p-2 rounded-lg">
                <FaWater className="text-green-600 text-xl" />
                <span>Water only when the topsoil feels dry.</span>
              </li>
              <li className="flex items-center gap-3 bg-green-50 p-2 rounded-lg">
                <FaSeedling className="text-green-600 text-xl" />
                <span>Fertilize once a month for steady growth.</span>
              </li>
              <li className="flex items-center gap-3 bg-green-50 p-2 rounded-lg">
                <FaLeaf className="text-green-600 text-xl" />
                <span>Wipe leaves occasionally to keep them shiny.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlantOfTheWeek;
