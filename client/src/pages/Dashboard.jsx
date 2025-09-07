import React from 'react';
import { useSelector } from 'react-redux';
import { selectCurrentUser } from '../features/auth/authSlice';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const user = useSelector(selectCurrentUser);

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-lg text-gray-700">Please log in to view your dashboard.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto bg-white rounded-lg shadow-xl p-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Welcome, {user.name}!
        </h1>
        <p className="text-xl text-gray-600 mb-8">Your role: <span className="font-semibold capitalize">{user.role}</span></p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {/* Quick Link Card: Quizzes */}
          <Link to="/quizzes" className="block bg-blue-500 text-white rounded-lg shadow-md p-6 hover:bg-blue-600 transition duration-300 transform hover:scale-105">
            <h2 className="text-2xl font-bold mb-2">Quizzes</h2>
            <p>Explore and take quizzes.</p>
          </Link>

          {/* Quick Link Card: Topics */}
          <Link to="/topics" className="block bg-green-500 text-white rounded-lg shadow-md p-6 hover:bg-green-600 transition duration-300 transform hover:scale-105">
            <h2 className="text-2xl font-bold mb-2">Topics</h2>
            <p>Browse different learning topics.</p>
          </Link>

          {/* Quick Link Card: Progress */}
          <Link to="/progress" className="block bg-purple-500 text-white rounded-lg shadow-md p-6 hover:bg-purple-600 transition duration-300 transform hover:scale-105">
            <h2 className="text-2xl font-bold mb-2">Progress</h2>
            <p>View your learning progress.</p>
          </Link>

          {/* Quick Link Card: Recommendations (if applicable) */}
          {user.role === 'student' && (
            <Link to="/recommendations" className="block bg-yellow-500 text-white rounded-lg shadow-md p-6 hover:bg-yellow-600 transition duration-300 transform hover:scale-105">
              <h2 className="text-2xl font-bold mb-2">Recommendations</h2>
              <p>Get personalized quiz recommendations.</p>
            </Link>
          )}

          {/* Quick Link Card: Users (Admin only) */}
          {user.role === 'admin' && (
            <Link to="/users" className="block bg-red-500 text-white rounded-lg shadow-md p-6 hover:bg-red-600 transition duration-300 transform hover:scale-105">
              <h2 className="text-2xl font-bold mb-2">User Management</h2>
              <p>Manage users and roles.</p>
            </Link>
          )}

          {/* Quick Link Card: Create Quiz (Admin/Teacher only) */}
          {(user.role === 'admin' || user.role === 'teacher') && (
            <Link to="/quizzes/new" className="block bg-indigo-500 text-white rounded-lg shadow-md p-6 hover:bg-indigo-600 transition duration-300 transform hover:scale-105">
              <h2 className="text-2xl font-bold mb-2">Create Quiz</h2>
              <p>Add a new quiz to the platform.</p>
            </Link>
          )}
        </div>

        {/* Placeholder for Recent Activity / Statistics */}
        <div className="bg-gray-50 p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Activity</h2>
          <p className="text-gray-600">No recent activity to display. Start a quiz or explore topics!</p>
          {/* In a real application, this would be dynamic content */}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;