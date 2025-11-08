
import React from 'react';

interface ResponseDisplayProps {
  response: string;
}

const ResponseDisplay: React.FC<ResponseDisplayProps> = ({ response }) => {
  return (
    <div className="mt-8 bg-gray-800/50 p-6 rounded-2xl shadow-lg border border-gray-700">
      <h3 className="text-xl font-bold text-cyan-400 mb-4">Generated Response</h3>
      <div className="prose prose-invert prose-sm sm:prose-base max-w-none text-gray-300 whitespace-pre-wrap">
        {response}
      </div>
    </div>
  );
};

export default ResponseDisplay;
