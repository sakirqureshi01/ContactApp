import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-[87vh] bg-gradient-to-br from-blue-50 to-purple-100 flex flex-col items-center justify-center text-center px-6 py-10">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800 mb-4">
        📇 Welcome to Contact App
      </h1>

      <p className="text-gray-600 max-w-xl text-lg sm:text-xl mb-6">
        Easily store, view, and manage all your contacts in one place.
        Stay organized and keep your network at your fingertips!
      </p>

      <Link
        to="/contact"
        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-full shadow-md transition duration-300"
      >
        Add Contacts
      </Link>

      <div className="mt-12 text-gray-500 text-sm">
        Built with ❤️ using React + MongoDB + Tailwind CSS
       
      </div>
      <h2
  style={{
    fontSize: "32px",
    fontWeight: "700",
    background: "linear-gradient(to right, #ff512f, #dd2476, #24c6dc)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  }}
>
  By-Sakir Raza ⭐
</h2>

    </div>
  );
};

export default Home;
