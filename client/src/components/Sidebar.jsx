import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCurrentUser } from '../features/auth/authSlice';

const Sidebar = () => {
  const user = useSelector(selectCurrentUser);

  if (!user) {
    return null; // Don't render sidebar if not logged in
  }

  return (
    <div className="w-64 bg-gray-700 text-white p-4 min-h-screen">
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
      <nav>
        <ul>
          <li className="mb-2">
            <Link to="/dashboard" className="block hover:bg-gray-600 p-2 rounded">Home</Link>
          </li>
          {user.role === 'admin' || user.role === 'teacher' ? (
            <li className="mb-2">
              <Link to="/topics" className="block hover:bg-gray-600 p-2 rounded">Topics</Link>
            </li>
          ) : null}
          {user.role === 'admin' || user.role === 'teacher' || user.role === 'student' ? (
            <li className="mb-2">
              <Link to="/quizzes" className="block hover:bg-gray-600 p-2 rounded">Quizzes</Link>
            </li>
          ) : null}
          {user.role === 'admin' || user.role === 'teacher' || user.role === 'student' ? (
            <li className="mb-2">
              <Link to="/progress" className="block hover:bg-gray-600 p-2 rounded">Progress</Link>
            </li>
          ) : null}
          {user.role === 'admin' ? (
            <li className="mb-2">
              <Link to="/users" className="block hover:bg-gray-600 p-2 rounded">Users</Link>
            </li>
          ) : null}
          {user.role === 'student' ? (
            <li className="mb-2">
              <Link to="/recommendations" className="block hover:bg-gray-600 p-2 rounded">Recommendations</Link>
            </li>
          ) : null}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;