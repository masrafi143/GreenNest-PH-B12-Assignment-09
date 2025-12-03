import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="max-w-5xl mx-auto py-16 px-6">
      <h1 className="text-4xl font-bold text-secondary mb-6">Privacy Policy</h1>

      <p className="text-gray-700 leading-relaxed mb-4">
        At GreenNest, we value your privacy and are committed to protecting your personal
        information. This Privacy Policy explains how we collect, use, and safeguard your data.
      </p>

      <h2 className="text-2xl font-semibold text-secondary mt-8 mb-3">
        Information We Collect
      </h2>
      <p className="text-gray-700 mb-4">
        We collect personal details such as name, email, and profile photo during
        authentication. We may also collect browsing information to improve user
        experience on the platform.
      </p>

      <h2 className="text-2xl font-semibold text-secondary mt-8 mb-3">
        How We Use Your Information
      </h2>
      <ul className="list-disc ml-6 text-gray-700 space-y-2">
        <li>To enhance your browsing and shopping experience</li>
        <li>To provide personalized recommendations</li>
        <li>To improve the platform through analytics</li>
        <li>To maintain secure authentication using Firebase</li>
      </ul>

      <h2 className="text-2xl font-semibold text-secondary mt-8 mb-3">
        Third-party Services
      </h2>
      <p className="text-gray-700 mb-4">
        We use Firebase Authentication and Google Sign-In services.
        These services may collect additional data based on their own policies.
      </p>

      <h2 className="text-2xl font-semibold text-secondary mb-3">
        Your Rights
      </h2>
      <p className="text-gray-700">
        You may request deletion or update of your information anytime.
        For support, contact us at: <strong>privacy@greennest.com</strong>.
      </p>
    </div>
  );
};

export default PrivacyPolicy;
