import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import PlantDetailsCard from "./PlantDetailsCard";
import { toast, ToastContainer } from "react-toastify";

const PlantDetails = () => {
  const plants = useLoaderData();
  const { id } = useParams();
  const [plant, setPlant] = useState(null);

  useEffect(() => {
    const plantDetails = plants.find((plant) => plant.plantId == id);
    setPlant(plantDetails);
  }, [plants, id]);

  if (!plant) {
    return (
      <div className="text-center mt-10 text-gray-500">
        Loading plant details...
      </div>
    );
  }

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Consultation booked successfully!");
    e.target.reset();
  };

  return (
    <div className="bg-primary">
      <div className="w-11/12 mx-auto py-6">
        <h2 className="text-3xl font-bold text-center mb-8 text-green-600">
          Plants Details
        </h2>
        <PlantDetailsCard plant={plant} />

        {/* Book Consultation Form */}
        <div className="mt-10 max-w-md mx-auto bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-2xl font-semibold text-green-700 mb-4 text-center">
            Book Consultation
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block mb-1 font-medium">Name</label>
              <input
                type="text"
                name="name"
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-400 outline-none"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="block mb-1 font-medium">Email</label>
              <input
                type="email"
                name="email"
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-400 outline-none"
                placeholder="Enter your email"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
            >
              Book Now
            </button>
          </form>
        </div>
      </div>
      <ToastContainer/>
    </div>
  );
};

export default PlantDetails;
