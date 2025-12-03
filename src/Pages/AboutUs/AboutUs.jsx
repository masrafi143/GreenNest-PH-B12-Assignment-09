import React from "react";

const AboutUs = () => {
  return (
    <div className="max-w-5xl mx-auto py-16 px-6">
      <h1 className="text-4xl font-bold text-secondary mb-6">About GreenNest</h1>

      <p className="text-gray-700 leading-relaxed mb-4">
        GreenNest is your trusted companion for bringing nature closer to your home.
        Our mission is to help plant lovers create a peaceful and refreshing indoor
        environment with healthy, beautiful plants.
      </p>

      <p className="text-gray-700 leading-relaxed mb-4">
        We provide expert plant care guides, high-quality indoor plants, and personalized
        consultation services to help you grow a greener lifestyle — no matter the season.
      </p>

      <h2 className="text-2xl font-semibold text-green-800 mt-8 mb-4">
        Why Choose GreenNest?
      </h2>

      <ul className="list-disc ml-6 text-gray-700 space-y-2">
        <li>Top-rated indoor plants curated by experts</li>
        <li>Easy plant care guides for beginners to advanced users</li>
        <li>Affordable and healthy air-purifying plants</li>
        <li>Expert plant care consultations</li>
        <li>Minimal and soothing user experience</li>
      </ul>
    </div>
  );
};

export default AboutUs;
