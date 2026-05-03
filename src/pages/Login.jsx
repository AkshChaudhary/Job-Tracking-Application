import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { login } from '../redux/slices/authSlice';
import { validateLoginForm } from '../utils/validation';
import { MOCK_USER } from '../utils/constants';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { isValid, errors: validationErrors } = validateLoginForm(formData);

    if (isValid) {
      // For demo purposes, use mock user
      dispatch(login(MOCK_USER));
      navigate('/dashboard');
    } else {
      setErrors(validationErrors);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center gradient-bg px-4 py-8">
      <div className="w-full max-w-md">
        <div className="card-base p-8 backdrop-blur-xl">
          <div className="text-center mb-8 animate-fade-in">
            <h1 className="text-5xl font-bold text-blue-600 dark:text-blue-400 mb-2">
              📋
            </h1>
            <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-2">
              Job Application Tracker
            </h2>
            <p className="text-gray-600 dark:text-gray-400 font-medium">
              Manage your job applications efficiently
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                  errors.email ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                }`}
                placeholder="your@email.com"
              />
              {errors.email && (
                <p className="text-red-500 text-sm font-medium flex items-center gap-1">
                  ✕ {errors.email}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                  errors.password ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                }`}
                placeholder="Enter your password"
              />
              {errors.password && (
                <p className="text-red-500 text-sm font-medium flex items-center gap-1">
                  ✕ {errors.password}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn-primary w-full py-3 text-base font-semibold"
            >
              Sign In
            </button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-8 p-5 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/30 dark:to-indigo-900/30 rounded-xl border border-blue-200 dark:border-blue-800/50">
            <p className="text-sm font-bold text-blue-900 dark:text-blue-100 mb-3 flex items-center gap-2">
              📝 Demo Credentials
            </p>
            <div className="space-y-2 text-xs">
              <p className="text-blue-800 dark:text-blue-200">
                Email: <span className="font-mono bg-blue-100 dark:bg-blue-800/50 px-2 py-1 rounded">demo@example.com</span>
              </p>
              <p className="text-blue-800 dark:text-blue-200">
                Password: <span className="font-mono bg-blue-100 dark:bg-blue-800/50 px-2 py-1 rounded">password123</span>
              </p>
              <p className="text-blue-700 dark:text-blue-300 pt-1">
                Use any valid email and password (min 6 chars) to login
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
