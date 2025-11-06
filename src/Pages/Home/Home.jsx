import React from 'react';
import Hero from './Hero';
import { useLoaderData } from 'react-router';
import TopRatedPlants from './TopRatedPlants';
import PlantCareTips from './PlantCareTips';
import PlantsCareExperts from './PlantsCareExperts';
import EcoDecorIdeas from './EcoDecorIdeas';
import PlantOfTheWeek from './PlantOfTheWeek';

const Home = () => {
    const plantsData = useLoaderData();
    // console.log(plantsData);
    return (
        <div>
            <Hero/>
            <TopRatedPlants plantsData={plantsData}/>
            <PlantCareTips/>
            <PlantsCareExperts/>
            <EcoDecorIdeas/>
            <PlantOfTheWeek/>
        </div>
    );
};

export default Home;