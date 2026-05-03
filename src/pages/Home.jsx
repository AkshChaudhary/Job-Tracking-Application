import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Home = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector(state => state.auth);

  return (
    <div className="min-h-screen gradient-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center animate-fade-in">
          <h1 className="text-6xl md:text-7xl font-black text-gray-900 dark:text-white mb-6 leading-tight">
            Track Your Job <span className="gradient-text">Search</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
            A modern, simple, and powerful tool to manage and track your job applications all in one place.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
            {isAuthenticated ? (
              <>
                <button
                  onClick={() => navigate('/dashboard')}
                  className="btn-primary px-8 py-4 text-lg font-semibold hover-lift"
                >
                  Go to Dashboard
                </button>
                <button
                  onClick={() => navigate('/applications')}
                  className="px-8 py-4 bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 font-semibold rounded-lg border-2 border-blue-600 dark:border-blue-400 hover:bg-blue-50 dark:hover:bg-gray-700 transition-all duration-200 hover-lift"
                >
                  View Applications
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => navigate('/login')}
                  className="btn-primary px-8 py-4 text-lg font-semibold hover-lift"
                >
                  Get Started
                </button>
                <button
                  onClick={() => navigate('/login')}
                  className="px-8 py-4 bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 font-semibold rounded-lg border-2 border-blue-600 dark:border-blue-400 hover:bg-blue-50 dark:hover:bg-gray-700 transition-all duration-200 hover-lift"
                >
                  Learn More
                </button>
              </>
            )}
          </div>

          {/* Features Section */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card-base p-8 hover-lift group">
              <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform">
                📊
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                Dashboard
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Get an overview of your application status with visual charts and statistics
              </p>
            </div>

            <div className="card-base p-8 hover-lift group">
              <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform">
                🔍
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                Search & Filter
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Easily search, filter, and sort your applications by status, company, or date
              </p>
            </div>

            <div className="card-base p-8 hover-lift group">
              <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform">
                💾
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                Local Storage
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Your data stays private and is saved locally in your browser
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
