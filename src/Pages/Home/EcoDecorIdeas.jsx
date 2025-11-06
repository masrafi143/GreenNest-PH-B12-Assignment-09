import React from 'react';

const EcoDecorIdeas = () => {
    return (
        <section className="pb-14 px-6 md:px-12 bg-primary">
            <h2 className="text-3xl font-bold text-green-800 text-center">
                Eco Decor Ideas
            </h2>
            <p className="text-center text-gray-700 my-5 max-w-2xl mx-auto">
                Discover creative ways to style your space with plants — bringing calmness, freshness, 
                and natural beauty into your home decor.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                
                {/* Idea 1 */}
                <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden">
                    <img 
                        src="https://thedecorkart.com/cdn/shop/articles/Eco-Friendly_Decor_Ideas_for_a_Sustainable_Home.jpg?v=1716142458&width=1500"
                        alt="Living Room Green Setup"
                        className="w-full h-56 object-cover"
                    />
                    <div className="p-5">
                        <h3 className="text-xl font-semibold text-green-700 mb-2">Living Room Oasis</h3>
                        <p className="text-gray-700 text-sm">
                            Arrange medium-sized leafy plants beside couches to create a relaxing, natural corner.
                        </p>
                    </div>
                </div>

                {/* Idea 2 */}
                <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden">
                    <img 
                        src="https://media.istockphoto.com/id/1372682941/photo/vertical-green-wall-in-a-living-room-interior-3d-render.jpg?s=612x612&w=0&k=20&c=kCDio3cs1ypyERkkojD680TpGmJ_CwUziqepSF6Nrm0="
                        alt="Hanging Plant Decor"
                        className="w-full h-56 object-cover"
                        />
                    <div className="p-5">
                        <h3 className="text-xl font-semibold text-green-700 mb-2">Hanging Beauties</h3>
                        <p className="text-gray-700 text-sm">
                            Use hanging pots near windows to maximize light and add depth to your room design.
                        </p>
                    </div>
                </div>

                {/* Idea 3 */}
                <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden">
                    <img 
                        src="https://i0.wp.com/cocolapinedesign.com/wp-content/uploads/MED43F6337A0BA246F5A98CF75AF8F87FCD_20190802145151.jpg?resize=1024,768&ssl=1"
                        alt="Desk Plant Setup"
                        className="w-full h-56 object-cover"
                    />
                    <div className="p-5">
                        <h3 className="text-xl font-semibold text-green-700 mb-2">Work Desk Refresh</h3>
                        <p className="text-gray-700 text-sm">
                            Place small succulents or cacti on desks for a minimalist, refreshing vibe that boosts focus.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default EcoDecorIdeas;
