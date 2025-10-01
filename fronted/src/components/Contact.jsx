import axios from 'axios';
import React, { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    fname: '',
    lname: '',
    phone: '',
    loc: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post('http://localhost:5000/api/contact', formData)
      .then(() => {
        toast.success('Form submitted successfully!');
        setFormData({
          fname: '',
          lname: '',
          phone: '',
          loc: ''
        });
      })
      .catch((err) => {
        console.error('Error submitting form:', err);
        toast.error('Failed to submit form. Please try again.');
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#e0f7fa] to-[#f3e5f5] p-4">
      <div className="bg-white/80 backdrop-blur-md border border-gray-200 shadow-2xl rounded-2xl p-8 w-full max-w-lg">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Contact Form</h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="fname" className="block text-sm font-medium text-gray-700 mb-1">
              First Name *
            </label>
            <input
              type="text"
              id="fname"
              name="fname"
              value={formData.fname}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:outline-none shadow"
              placeholder="Enter your First Name"
            />
          </div>

          <div>
            <label htmlFor="lname" className="block text-sm font-medium text-gray-700 mb-1">
              Last Name *
            </label>
            <input
              type="text"
              id="lname"
              name="lname"
              value={formData.lname}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:outline-none shadow"
              placeholder="Enter your Last Name"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:outline-none shadow"
              placeholder="+91 98765XXXXX"
            />
          </div>

          <div>
            <label htmlFor="loc" className="block text-sm font-medium text-gray-700 mb-1">
              Location *
            </label>
            <select
              id="loc"
              name="loc"
              value={formData.loc}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-purple-500 focus:outline-none shadow"
            >
              <option value="">Select an option</option>
              {['sim', 'email', 'mobile'].map((option) => (
                <option key={option} value={option}>
                  {option.charAt(0).toUpperCase() + option.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-semibold shadow-lg transition-all"
          >
            Submit Form
          </button>
        </form>
        <ToastContainer position="top-right" autoClose={3000} />
      </div>
    </div>
  );
};

export default Contact;
