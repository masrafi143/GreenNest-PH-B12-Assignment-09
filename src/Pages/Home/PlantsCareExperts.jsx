import React from 'react';

const PlantsCareExperts = () => {
    return (
        <section className="pb-14 px-6 md:px-12 bg-primary">
            <h2 className="text-3xl font-bold text-green-800 text-center mb-10">
                Meet Our Green Experts
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">

                {/* Expert 1 */}
                <div className="bg-accent rounded-2xl shadow-md hover:shadow-lg p-6 text-center transition-all duration-300">
                    <img 
                        src="https://houseplantsitter.com/wp-content/uploads/2020/08/plant-care-visit.png"
                        alt="Expert 1"
                        className="w-28 h-28 object-cover rounded-full mx-auto mb-4 border-2 border-green-200"
                    />
                    <h3 className="text-xl font-semibold text-green-700">Sophia Green</h3>
                    <p className="text-gray-600 mt-1">Indoor Plant Specialist</p>
                </div>

                {/* Expert 2 */}
                <div className="bg-accent rounded-2xl shadow-md hover:shadow-lg p-6 text-center transition-all duration-300">
                    <img 
                        src="https://media.gettyimages.com/id/1438592931/photo/beautiful-young-woman-with-curly-hair-watering-house-plants.jpg?s=612x612&w=0&k=20&c=ASLe4R2cBUrsU_RRQnavpqlcHTee81JUbBoeMecwIhg="
                        alt="Expert 2"
                        className="w-28 h-28 object-cover rounded-full mx-auto mb-4 border-2 border-green-200"
                    />
                    <h3 className="text-xl font-semibold text-green-700">Daniel Leaf</h3>
                    <p className="text-gray-600 mt-1">Air-Purifying Plants Expert</p>
                </div>

                {/* Expert 3 */}
                <div className="bg-accent rounded-2xl shadow-md hover:shadow-lg p-6 text-center transition-all duration-300">
                    <img 
                        src="https://media.gettyimages.com/id/1193068543/photo/young-woman-caring-for-plants-in-a-small-shop.jpg?s=612x612&w=0&k=20&c=fpazeRZTz55pmwXR_Um2C-HD-iPalTS1MvZggBJEZQY="
                        alt="Expert 3"
                        className="w-28 h-28 object-cover rounded-full mx-auto mb-4 border-2 border-green-200"
                    />
                    <h3 className="text-xl font-semibold text-green-700">Lily Moss</h3>
                    <p className="text-gray-600 mt-1">Succulent & Cactus Care</p>
                </div>

                {/* Expert 4 */}
                <div className="bg-accent rounded-2xl shadow-md hover:shadow-lg p-6 text-center transition-all duration-300">
                    <img 
                        src="https://img.freepik.com/premium-photo/young-businesswoman-sprays-plants-flowerpots_1391-2520.jpg?semt=ais_hybrid&w=740&q=80"
                        alt="Expert 4"
                        className="w-28 h-28 object-cover rounded-full mx-auto mb-4 border-2 border-green-200"
                    />
                    <h3 className="text-xl font-semibold text-green-700">Ethan Bloom</h3>
                    <p className="text-gray-600 mt-1">Tropical Plant Enthusiast</p>
                </div>
            </div>
        </section>
    );
};

export default PlantsCareExperts;
