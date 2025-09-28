import React from 'react';
import config from '../constants.js';

const LandingPage = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <header className="p-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-blue-600">FlavorFind</h1>
      </header>
      <main className="flex-grow flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Discover Your Next Favorite Meal
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            FlavorFind connects you with the best local restaurants. Manage your own eatery or explore a world of flavors.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <button 
              onClick={() => onLogin('owner@demo.com', 'password')}
              className="w-full sm:w-auto bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors duration-300 shadow-md"
            >
              Demo as Restaurant Owner
            </button>
             <button 
              onClick={() => onLogin('customer@demo.com', 'password')}
              className="w-full sm:w-auto bg-green-600 text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-green-700 transition-colors duration-300 shadow-md"
            >
              Demo as Customer
            </button>
            <a 
              href={`${config.BACKEND_URL}/admin`} 
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-gray-700 text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-gray-800 transition-colors duration-300 shadow-md"
            >
              Admin Panel
            </a>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;
