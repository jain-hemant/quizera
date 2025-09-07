import React from 'react';

const Unauthorized = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold text-red-600">Unauthorized Access</h1>
      <p className="text-lg text-gray-700 mt-4">You do not have permission to view this page.</p>
    </div>
  );
};

export default Unauthorized;