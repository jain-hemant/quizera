import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getRecommendations, reset } from '../features/recommendations/recommendationSlice';
import { selectCurrentUser } from '../features/auth/authSlice';
import { getProgresses } from '../features/progress/progressSlice';

const Recommendations = () => {
  const dispatch = useDispatch();
  const user = useSelector(selectCurrentUser);
  const { recommendations, isLoading, isError, message } = useSelector((state) => state.recommendations);
  const { progresses } = useSelector((state) => state.progresses);

  useEffect(() => {
    if (user) {
      dispatch(getProgresses());
    }
  }, [user, dispatch]);

  useEffect(() => {
    if (user && progresses.length > 0) {
      dispatch(getRecommendations({ userId: user._id, progressData: progresses }));
    }

    return () => {
      dispatch(reset());
    };
  }, [user, progresses, dispatch]);

  if (isLoading) {
    return <div className="p-4">Loading recommendations...</div>;
  }

  if (isError) {
    return <div className="p-4 text-red-600">Error: {message}</div>;
  }

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-4">Quiz Recommendations</h1>
      {recommendations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recommendations.map((rec, index) => (
            <div key={index} className="bg-white p-4 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-2">{rec.title}</h2>
              <p className="text-gray-700 mb-2">Reason: {rec.reason}</p>
              <p className="text-gray-600 text-sm">Quiz ID: {rec.quiz_id}</p>
            </div>
          ))}
        </div>
      ) : (
        <p>No recommendations found.</p>
      )}
    </div>
  );
};

export default Recommendations;