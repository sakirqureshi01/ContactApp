import React from 'react';

const About = () => {
  return (
    <>
    <div className="min-h-screen flex items-center justify-center px-6 py-12 bg-gradient-to-br from-indigo-100 via-white to-pink-100">
      <div className="max-w-3xl w-full bg-white/70 backdrop-blur-md shadow-xl border border-indigo-100 rounded-2xl p-8 sm:p-12">
        <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-6 tracking-tight">
          About <span className="text-indigo-600">ContactApp</span>
        </h1>

        <p className="text-gray-700 text-lg leading-relaxed mb-4">
          📇 <strong>ContactApp</strong> is a sleek, responsive contact management tool built with the <span className="font-medium text-indigo-600">MERN</span> stack (MongoDB, Express, React, Node.js).
        </p>

        <p className="text-gray-700 text-lg leading-relaxed mb-4">
          Easily <span className="font-semibold text-indigo-700">create</span>, <span className="font-semibold text-indigo-700">view</span>, and <span className="font-semibold text-indigo-700">manage</span> your contacts with an intuitive user interface and real-time updates.
        </p>

        <p className="text-gray-700 text-lg leading-relaxed">
          💡 Ideal for developers learning full-stack development or anyone needing a lightweight contact manager — <strong>ContactApp</strong> offers a modern foundation built with best practices.
        </p>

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
    </div>
  

    </>
    
  );
};

export default About;
