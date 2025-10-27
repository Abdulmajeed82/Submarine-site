import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex font-bold">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">About Us</h2>
        <p className="text-gray-600 mb-6 text-justify">Dive Deeper. Think Bigger. Choose Emjay.

At Emjay, we’re redefining what’s possible beneath the surface. As the world’s first and only dedicated e-commerce platform for submarines, we specialize in making oceanic exploration and underwater mobility more accessible, innovative, and exciting than ever before.

Whether you're a private enthusiast, a marine researcher, a luxury resort owner, or part of a security or rescue agency — Emjay brings you cutting-edge submersible technology, backed by engineering excellence and seamless customer service.</p>
        <Link
          to="/"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
};

export default About; 