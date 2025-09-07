import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { createTopic, updateTopic, getTopics, reset } from '../features/topics/topicSlice';

const TopicForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    difficulty: 'beginner',
    tags: '',
  });

  const { title, description, difficulty, tags } = formData;

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { id } = useParams(); // Get topic ID from URL for editing

  const { topics, isLoading, isError, isSuccess, message } = useSelector((state) => state.topics);

  useEffect(() => {
    if (isError) {
      toast.error(message);
    }

    if (isSuccess && (id || !id)) { // Check for success after create/update
      toast.success(id ? 'Topic updated successfully!' : 'Topic created successfully!');
      setTimeout(() => {
        navigate('/topics');
      }, 100); // Small delay to allow toast to render
    }

    if (id) {
      // Fetch topic data if in edit mode
      const topicToEdit = topics.find((topic) => topic._id === id);
      if (topicToEdit) {
        setFormData({
          title: topicToEdit.title,
          description: topicToEdit.description,
          difficulty: topicToEdit.difficulty,
          tags: topicToEdit.tags.join(', '),
        });
      } else {
        // If topic not found, try fetching all topics again
        dispatch(getTopics());
      }
    }

    return () => {
      dispatch(reset()); // Reset state on unmount
    };
  }, [id, topics, isError, isSuccess, message, navigate, dispatch]);

  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const onSubmit = (e) => {
    e.preventDefault();

    const topicData = {
      title,
      description,
      difficulty,
      tags: tags.split(',').map((tag) => tag.trim()),
    };

    if (id) {
      dispatch(updateTopic({ id, topicData }));
    } else {
      dispatch(createTopic(topicData));
    }
  };

  if (isLoading) {
    return <div className="p-4">Loading...</div>;
  }

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-4">{id ? 'Edit Topic' : 'Create Topic'}</h1>
      <form onSubmit={onSubmit} className="bg-white p-6 rounded-lg shadow-md">
        <div className="mb-4">
          <label htmlFor="title" className="block text-gray-700 text-sm font-bold mb-2">Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={title}
            onChange={onChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="description" className="block text-gray-700 text-sm font-bold mb-2">Description</label>
          <textarea
            id="description"
            name="description"
            value={description}
            onChange={onChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline h-32"
            required
          ></textarea>
        </div>
        <div className="mb-4">
          <label htmlFor="difficulty" className="block text-gray-700 text-sm font-bold mb-2">Difficulty</label>
          <select
            id="difficulty"
            name="difficulty"
            value={difficulty}
            onChange={onChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            required
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>
        <div className="mb-4">
          <label htmlFor="tags" className="block text-gray-700 text-sm font-bold mb-2">Tags (comma-separated)</label>
          <input
            type="text"
            id="tags"
            name="tags"
            value={tags}
            onChange={onChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          />
        </div>
        <div className="flex items-center justify-between">
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            {id ? 'Update Topic' : 'Create Topic'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TopicForm;