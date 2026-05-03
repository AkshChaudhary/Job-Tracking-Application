import React from 'react';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center px-4">
      <div className="text-center animate-fade-in">
        <div className="text-8xl font-black gradient-text mb-6 animate-bounce-light">
          404
        </div>
        <h1 className="text-5xl font-black text-gray-900 dark:text-white mb-4">
          Page Not Found
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto font-medium">
          Sorry, the page you're looking for doesn't exist.
        </p>
        <button
          onClick={() => navigate('/')}
          className="btn-primary px-8 py-4 text-lg font-semibold hover-lift"
        >
          Go Home
        </button>
      </div>
    </div>
  );
};

export default NotFound;
