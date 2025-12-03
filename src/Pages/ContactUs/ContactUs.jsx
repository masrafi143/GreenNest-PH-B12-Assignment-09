import React from "react";

const ContactUs = () => {
  return (
    <div className="max-w-4xl mx-auto py-16 px-6">
      <h1 className="text-4xl font-bold text-secondary mb-6">Contact Us</h1>

      <p className="text-gray-700 mb-8">
        Have questions about plant care, orders, or consultations?
        We're here to help! Send us a message and our team will get back to you soon.
      </p>

      <form className="bg-white shadow-md rounded-lg p-8 space-y-5">
        <div>
          <label className="block font-medium text-gray-700 mb-1">Name</label>
          <input
            type="text"
            className="input text-gray-600 w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-secondary"
            placeholder="Your name"
          />
        </div>

        <div>
          <label className="block font-medium text-gray-700 mb-1">Email</label>
          <input
            type="email"
            className="input text-gray-600 w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-secondary"
            placeholder="your@email.com"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Message</label>
          <textarea
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-secondary"
            rows="4"
            placeholder="Write your message..."
          ></textarea>
        </div>

        <button
          type="submit"
          className="bg-secondary hover:bg-green-900 text-white px-6 py-2 rounded-md font-medium"
        >
          Send Message
        </button>
      </form>

      <div className="mt-10 text-gray-700">
        <h2 className="text-xl font-semibold text-secondary">GreenNest Office</h2>
        <p>Dhaka, Bangladesh</p>
        <p>Email: support@greennest.com</p>
        <p>Phone: +880-1234-567890</p>
      </div>
    </div>
  );
};

export default ContactUs;
