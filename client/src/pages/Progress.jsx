import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getProgresses, deleteProgress, reset } from '../features/progress/progressSlice';
import { Link } from 'react-router-dom';

const ProgressList = () => {
  const dispatch = useDispatch();
  const { progresses, isLoading, isError, message } = useSelector((state) => state.progresses);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(getProgresses());

    return () => {
      dispatch(reset());
    };
  }, [dispatch]);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this progress record?')) {
      dispatch(deleteProgress(id));
    }
  };

  if (isLoading) {
    return <div className="p-4">Loading progress...</div>;
  }

  if (isError) {
    return <div className="p-4 text-red-600">Error: {message}</div>;
  }

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-4">Progress Records</h1>
      {(user && (user.role === 'admin' || user.role === 'teacher')) && (
        <Link to="/progress/new" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mb-4 inline-block">
          Create New Progress Record
        </Link>
      )}
      {progresses.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
            <thead className="bg-gray-200 text-gray-700">
              <tr>
                <th className="py-3 px-4 text-left">User</th>
                <th className="py-3 px-4 text-left">Topic</th>
                <th className="py-3 px-4 text-left">Mastery Score</th>
                <th className="py-3 px-4 text-left">Attempts</th>
                <th className="py-3 px-4 text-left">Last Updated</th>
                {(user && (user.role === 'admin' || user.role === 'teacher')) && (
                  <th className="py-3 px-4 text-left">Actions</th>
                )}
              </tr>
            </thead>
            <tbody>
              {progresses.map((progress) => (
                <tr key={progress._id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="py-3 px-4">{progress.user_id ? progress.user_id.name : 'N/A'}</td>
                  <td className="py-3 px-4">{progress.topic_id ? progress.topic_id.title : 'N/A'}</td>
                  <td className="py-3 px-4">{progress.mastery_score}</td>
                  <td className="py-3 px-4">{progress.attempts}</td>
                  <td className="py-3 px-4">{new Date(progress.last_updated).toLocaleDateString()}</td>
                  {(user && (user.role === 'admin' || user.role === 'teacher')) && (
                    <td className="py-3 px-4 flex space-x-2">
                      <Link to={`/progress/edit/${progress._id}`} className="bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-1 px-3 rounded text-sm">
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(progress._id)}
                        className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded text-sm"
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>No progress data found.</p>
      )}
    </div>
  );
};

export default ProgressList;