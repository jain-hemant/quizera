import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { createProgress, updateProgress, getProgresses, reset } from '../features/progress/progressSlice';
import { getTopics } from '../features/topics/topicSlice';
import { getUsers } from '../features/users/userSlice'; // Assuming a userSlice for fetching users

const ProgressForm = () => {
  const [formData, setFormData] = useState({
    user_id: '',
    topic_id: '',
    mastery_score: 0,
    attempts: 0,
  });

  const { user_id, topic_id, mastery_score, attempts } = formData;

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { id } = useParams(); // Get progress ID from URL for editing

  const { progresses, isLoading, isError, isSuccess, message } = useSelector((state) => state.progresses);
  const { topics } = useSelector((state) => state.topics);
  const { users } = useSelector((state) => state.users); // Assuming a userSlice

  useEffect(() => {
    dispatch(getTopics()); // Fetch topics for dropdown
    dispatch(getUsers()); // Fetch users for dropdown

    if (isError) {
      toast.error(message);
    }

    if (isSuccess && (id || !id)) { // Check for success after create/update
      toast.success(id ? 'Progress updated successfully!' : 'Progress created successfully!');
      setTimeout(() => {
        navigate('/progress');
      }, 100); // Small delay to allow toast to render
    }

    if (id) {
      // Fetch progress data if in edit mode
      const progressToEdit = progresses.find((progress) => progress._id === id);
      if (progressToEdit) {
        setFormData({
          user_id: progressToEdit.user_id ? progressToEdit.user_id._id : '', // Safely access user_id._id
          topic_id: progressToEdit.topic_id ? progressToEdit.topic_id._id : '', // Safely access topic_id._id
          mastery_score: progressToEdit.mastery_score,
          attempts: progressToEdit.attempts,
        });
      } else {
        // If progress not found, try fetching all progresses again
        dispatch(getProgresses());
      }
    }

    return () => {
      dispatch(reset()); // Reset state on unmount
    };
  }, [id, progresses, isError, isSuccess, message, navigate, dispatch]);

  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const onSubmit = (e) => {
    e.preventDefault();

    const progressData = {
      user_id,
      topic_id,
      mastery_score: Number(mastery_score),
      attempts: Number(attempts),
    };

    if (id) {
      dispatch(updateProgress({ id, progressData }));
    } else {
      dispatch(createProgress(progressData));
    }
  };

  if (isLoading) {
    return <div className="p-4">Loading...</div>;
  }

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-4">{id ? 'Edit Progress' : 'Create Progress'}</h1>
      <form onSubmit={onSubmit} className="bg-white p-6 rounded-lg shadow-md">
        <div className="mb-4">
          <label htmlFor="user_id" className="block text-gray-700 text-sm font-bold mb-2">User</label>
          <select
            id="user_id"
            name="user_id"
            value={user_id}
            onChange={onChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            required
          >
            <option value="">Select a User</option>
            {users.map((user) => (
              <option key={user._id} value={user._id}>
                {user.name}
              </option>
            ))}
          </select>
        </div>
        <div className="mb-4">
          <label htmlFor="topic_id" className="block text-gray-700 text-sm font-bold mb-2">Topic</label>
          <select
            id="topic_id"
            name="topic_id"
            value={topic_id}
            onChange={onChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            required
          >
            <option value="">Select a Topic</option>
            {topics.map((topic) => (
              <option key={topic._id} value={topic._id}>
                {topic.title}
              </option>
            ))}
          </select>
        </div>
        <div className="mb-4">
          <label htmlFor="mastery_score" className="block text-gray-700 text-sm font-bold mb-2">Mastery Score</label>
          <input
            type="number"
            id="mastery_score"
            name="mastery_score"
            value={mastery_score}
            onChange={onChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            step="0.01"
            min="0"
            max="1"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="attempts" className="block text-gray-700 text-sm font-bold mb-2">Attempts</label>
          <input
            type="number"
            id="attempts"
            name="attempts"
            value={attempts}
            onChange={onChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            min="0"
            required
          />
        </div>
        <div className="flex items-center justify-between">
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            {id ? 'Update Progress' : 'Create Progress'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProgressForm;