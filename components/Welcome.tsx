
import React from 'react';

const Welcome: React.FC = () => {
  return (
    <div className="mt-10 text-center bg-gray-800/30 p-8 rounded-2xl border border-gray-700">
      <h2 className="text-2xl font-bold text-gray-200">Welcome to Your AI Assistant</h2>
      <p className="mt-2 text-gray-400 max-w-xl mx-auto">
        Please select a task from the dropdown above to begin. You can generate speeches, compose emails, and more by providing a few key details.
      </p>
    </div>
  );
};

export default Welcome;
