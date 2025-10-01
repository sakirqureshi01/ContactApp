import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FaHome, FaInfoCircle, FaPhoneAlt, FaUsers } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { path: '/', label: 'Home', icon: <FaHome /> },
    { path: '/about', label: 'About', icon: <FaInfoCircle /> },
    { path: '/contact', label: 'Add Contacts', icon: <FaPhoneAlt /> },
    { path: '/userData', label: 'Contact Lists', icon: <FaUsers /> },
  ];

  return (
    <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg sticky top-0 z-50 rounded-b-xl">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">

        <NavLink
          to="/"
          className="text-2xl font-bold flex items-center gap-2 hover:scale-105 transition-transform duration-300"
        >
          <span role="img" aria-label="logo">📇</span> ContactApp
        </NavLink>


        <nav className="hidden md:flex gap-6">
          {links.map(({ path, label, icon }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${isActive
                  ? 'bg-white text-indigo-700 shadow-md'
                  : 'hover:bg-white hover:text-purple-700 text-white'
                }`
              }
            >
              {icon} {label}
            </NavLink>
          ))}
        </nav>


        <button
          className="md:hidden text-white text-2xl focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? '✖' : '☰'}
        </button>
      </div>


      {isOpen && (
        <nav className="md:hidden bg-gradient-to-r from-indigo-600 to-purple-600 px-4 pb-4 space-y-2">
          {links.map(({ path, label, icon }) => (
            <NavLink
              key={path}
              to={path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${isActive
                  ? 'bg-white text-indigo-700'
                  : 'hover:bg-white hover:text-purple-700 text-white'
                }`
              }
            >
              {icon} {label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Navbar;
