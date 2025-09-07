import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getQuizzes, deleteQuiz, reset } from '../features/quizzes/quizSlice';
import { Link } from 'react-router-dom';

const QuizList = () => {
  const dispatch = useDispatch();
  const { quizzes, isLoading, isError, message } = useSelector((state) => state.quizzes);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(getQuizzes());

    return () => {
      dispatch(reset());
    };
  }, [dispatch]);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this quiz?')) {
      dispatch(deleteQuiz(id));
    }
  };

  if (isLoading) {
    return <div className="p-4">Loading quizzes...</div>;
  }

  if (isError) {
    return <div className="p-4 text-red-600">Error: {message}</div>;
  }

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-4">Quizzes</h1>
      {(user && (user.role === 'admin' || user.role === 'teacher')) && (
        <Link to="/quizzes/new" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mb-4 inline-block">
          Create New Quiz
        </Link>
      )}
      {quizzes.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
            <thead className="bg-gray-200 text-gray-700">
              <tr>
                <th className="py-3 px-4 text-left">Title</th>
                <th className="py-3 px-4 text-left">Topic</th>
                <th className="py-3 px-4 text-left">Difficulty</th>
                <th className="py-3 px-4 text-left">Questions</th>
                {(user && (user.role === 'admin' || user.role === 'teacher')) && (
                  <th className="py-3 px-4 text-left">Actions</th>
                )}
              </tr>
            </thead>
            <tbody>
              {quizzes.map((quiz) => (
                <tr key={quiz._id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="py-3 px-4">{quiz.title}</td>
                  <td className="py-3 px-4">{quiz.topic_id ? quiz.topic_id.title : 'N/A'}</td>
                  <td className="py-3 px-4">{quiz.difficulty}</td>
                  <td className="py-3 px-4">{quiz.questions.length}</td>
                  {(user && (user.role === 'admin' || user.role === 'teacher')) && (
                    <td className="py-3 px-4 flex space-x-2">
                      <Link to={`/quizzes/edit/${quiz._id}`} className="bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-1 px-3 rounded text-sm">
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(quiz._id)}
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
        <p>No quizzes found.</p>
      )}
    </div>
  );
};

export default QuizList;