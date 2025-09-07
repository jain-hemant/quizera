import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 to-purple-600 flex flex-col items-center justify-center text-white p-4">
      <h1 className="text-5xl md:text-7xl font-extrabold text-center mb-6 animate-fade-in-down">
        Welcome to Quizera!
      </h1>
      <p className="text-lg md:text-xl text-center max-w-2xl mb-10 opacity-0 animate-fade-in delay-200">
        Your ultimate platform for creating, taking, and mastering quizzes.
        Whether you're a student looking to test your knowledge or a teacher
        aiming to engage your class, Quizera has you covered.
      </p>
      <div className="flex space-x-4 opacity-0 animate-fade-in delay-400">
        <Link
          to="/register"
          className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-full text-lg font-semibold shadow-lg transform hover:scale-105 transition duration-300"
        >
          Get Started
        </Link>
        <Link
          to="/about"
          className="border border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 rounded-full text-lg font-semibold shadow-lg transform hover:scale-105 transition duration-300"
        >
          Learn More
        </Link>
      </div>

      {/* Feature Section */}
      <section className="w-full max-w-4xl mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-gray-800">
        <div className="bg-white p-6 rounded-lg shadow-xl text-center transform hover:scale-105 transition duration-300">
          <h3 className="text-2xl font-bold mb-3 text-blue-600">Create Quizzes</h3>
          <p>Design interactive quizzes with various question types.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-xl text-center transform hover:scale-105 transition duration-300">
          <h3 className="text-2xl font-bold mb-3 text-purple-600">Take Quizzes</h3>
          <p>Challenge yourself with quizzes on diverse topics.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-xl text-center transform hover:scale-105 transition duration-300">
          <h3 className="text-2xl font-bold mb-3 text-green-600">Track Progress</h3>
          <p>Monitor your learning journey and mastery scores.</p>
        </div>
      </section>

      {/* Simple CSS for animations (can be moved to index.css or App.css) */}
      <style jsx>{`
        @keyframes fade-in-down {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .animate-fade-in-down {
          animation: fade-in-down 1s ease-out forwards;
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }

        .delay-200 {
          animation-delay: 0.2s;
        }

        .delay-400 {
          animation-delay: 0.4s;
        }
      `}</style>
    </div>
  );
};

export default Home;