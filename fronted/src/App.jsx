import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import UserData from './components/UserData';
import Navbar from './components/Navbar';
import axios from 'axios';

const App = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/contact');
        setUsers(res.data);
      } catch (err) {
        console.error('Error fetching users:', err);
      }
    };

    fetchData();
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-blue-100 text-gray-900 font-sans">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home users={users} />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact users={users} />} />
            <Route path="/userData" element={<UserData users={users} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
