import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { createQuiz, updateQuiz, getQuizzes, reset } from '../features/quizzes/quizSlice';
import { getTopics } from '../features/topics/topicSlice';

const QuizForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    topic_id: '',
    difficulty: 'easy',
    questions: [],
  });

  const { title, topic_id, difficulty, questions } = formData;

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { id } = useParams(); // Get quiz ID from URL for editing

  const { quizzes, isLoading, isError, isSuccess, message } = useSelector((state) => state.quizzes);
  const { topics } = useSelector((state) => state.topics);
  const { user } = useSelector((state) => state.auth);

    useEffect(() => {
    if (isError) {
      toast.error(message);
    }

    if (isSuccess && (id || !id)) { // Check for success after create/update
      toast.success(id ? 'Quiz updated successfully!' : 'Quiz created successfully!');
      setTimeout(() => {
        navigate('/quizzes');
      }, 100); // Small delay to allow toast to render
    }

    if (id) {
      // Fetch quiz data if in edit mode
      const quizToEdit = quizzes.find((quiz) => quiz._id === id);
      if (quizToEdit) {
        setFormData({
          title: quizToEdit.title,
          topic_id: quizToEdit.topic_id ? quizToEdit.topic_id._id : '', // Safely access topic_id._id
          difficulty: quizToEdit.difficulty,
          questions: quizToEdit.questions,
        });
      } else {
        // If quiz not found, try fetching all quizzes again
        dispatch(getQuizzes());
      }
    }

    return () => {
      dispatch(reset()); // Reset state on unmount
    };
  }, [id, quizzes, isError, isSuccess, message, navigate, dispatch]);

  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const onQuestionChange = (index, e) => {
    const newQuestions = [...questions];
    newQuestions[index][e.target.name] = e.target.value;
    setFormData((prevState) => ({
      ...prevState,
      questions: newQuestions,
    }));
  };

  const onOptionChange = (qIndex, oIndex, e) => {
    const newQuestions = [...questions];
    newQuestions[qIndex].options[oIndex] = e.target.value;
    setFormData((prevState) => ({
      ...prevState,
      questions: newQuestions,
    }));
  };

  const addQuestion = () => {
    setFormData((prevState) => ({
      ...prevState,
      questions: [
        ...prevState.questions,
        { question: '', options: ['', '', '', ''], correct_answer: '', explanation: '' },
      ],
    }));
  };

  const removeQuestion = (index) => {
    const newQuestions = questions.filter((_, i) => i !== index);
    setFormData((prevState) => ({
      ...prevState,
      questions: newQuestions,
    }));
  };

  const onSubmit = (e) => {
    e.preventDefault();

    const quizData = {
      title,
      topic_id,
      difficulty,
      questions,
      created_by: user._id, // Assuming user is logged in
    };

    if (id) {
      dispatch(updateQuiz({ id, quizData }));
    } else {
      dispatch(createQuiz(quizData));
    }
  };

  if (isLoading) {
    return <div className="p-4">Loading...</div>;
  }

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-4">{id ? 'Edit Quiz' : 'Create Quiz'}</h1>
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
          <label htmlFor="difficulty" className="block text-gray-700 text-sm font-bold mb-2">Difficulty</label>
          <select
            id="difficulty"
            name="difficulty"
            value={difficulty}
            onChange={onChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            required
          >
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>

        <h2 className="text-2xl font-bold mb-4">Questions</h2>
        {questions.map((q, qIndex) => (
          <div key={qIndex} className="bg-gray-50 p-4 rounded-lg shadow-sm mb-4">
            <div className="mb-4">
              <label htmlFor={`question-${qIndex}`} className="block text-gray-700 text-sm font-bold mb-2">Question {qIndex + 1}</label>
              <input
                type="text"
                id={`question-${qIndex}`}
                name="question"
                value={q.question}
                onChange={(e) => onQuestionChange(qIndex, e)}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2">Options</label>
              {q.options.map((option, oIndex) => (
                <input
                  key={oIndex}
                  type="text"
                  name="option"
                  value={option}
                  onChange={(e) => onOptionChange(qIndex, oIndex, e)}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-2 leading-tight focus:outline-none focus:shadow-outline"
                  placeholder={`Option ${oIndex + 1}`}
                  required
                />
              ))}
            </div>
            <div className="mb-4">
              <label htmlFor={`correct_answer-${qIndex}`} className="block text-gray-700 text-sm font-bold mb-2">Correct Answer</label>
              <input
                type="text"
                id={`correct_answer-${qIndex}`}
                name="correct_answer"
                value={q.correct_answer}
                onChange={(e) => onQuestionChange(qIndex, e)}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                required
              />
            </div>
            <div className="mb-4">
              <label htmlFor={`explanation-${qIndex}`} className="block text-gray-700 text-sm font-bold mb-2">Explanation</label>
              <textarea
                id={`explanation-${qIndex}`}
                name="explanation"
                value={q.explanation}
                onChange={(e) => onQuestionChange(qIndex, e)}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline h-20"
              ></textarea>
            </div>
            <button
              type="button"
              onClick={() => removeQuestion(qIndex)}
              className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            >
              Remove Question
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={addQuestion}
          className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mb-4"
        >
          Add Question
        </button>

        <div className="flex items-center justify-between">
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            {id ? 'Update Quiz' : 'Create Quiz'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default QuizForm;