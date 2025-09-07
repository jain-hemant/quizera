import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getTopics, deleteTopic, reset } from '../features/topics/topicSlice';
import { Link } from 'react-router-dom';

const TopicList = () => {
  const dispatch = useDispatch();
  const { topics, isLoading, isError, message } = useSelector((state) => state.topics);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(getTopics());

    return () => {
      dispatch(reset());
    };
  }, [dispatch]);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this topic?')) {
      dispatch(deleteTopic(id));
    }
  };

  if (isLoading) {
    return <div className="p-4">Loading topics...</div>;
  }

  if (isError) {
    return <div className="p-4 text-red-600">Error: {message}</div>;
  }

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-4">Topics</h1>
      {(user && (user.role === 'admin' || user.role === 'teacher')) && (
        <Link to="/topics/new" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mb-4 inline-block">
          Create New Topic
        </Link>
      )}
      {topics.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
            <thead className="bg-gray-200 text-gray-700">
              <tr>
                <th className="py-3 px-4 text-left">Title</th>
                <th className="py-3 px-4 text-left">Description</th>
                <th className="py-3 px-4 text-left">Difficulty</th>
                <th className="py-3 px-4 text-left">Tags</th>
                {(user && (user.role === 'admin' || user.role === 'teacher')) && (
                  <th className="py-3 px-4 text-left">Actions</th>
                )}
              </tr>
            </thead>
            <tbody>
              {topics.map((topic) => (
                <tr key={topic._id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="py-3 px-4">{topic.title}</td>
                  <td className="py-3 px-4">{topic.description}</td>
                  <td className="py-3 px-4">{topic.difficulty}</td>
                  <td className="py-3 px-4">{topic.tags.join(', ')}</td>
                  {(user && (user.role === 'admin' || user.role === 'teacher')) && (
                    <td className="py-3 px-4 flex space-x-2">
                      <Link to={`/topics/edit/${topic._id}`} className="bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-1 px-3 rounded text-sm">
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(topic._id)}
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
        <p>No topics found.</p>
      )}
    </div>
  );
};

export default TopicList;