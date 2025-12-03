import React from "react";
import PlantsCard from "./PlantsCard";

const TopRatedPlants = ({ plantsData }) => {
//   console.log(plantsData);
  return (
    <div className=" bg-primary">
      <div className="w-11/12 mx-auto py-10">
        <h2 className="font-bold text-3xl text-secondary text-center pb-5">Top Rated Indoor Plants</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {plantsData.map((plant) => (
            <PlantsCard key={plant.plantId} plant={plant} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TopRatedPlants;
