import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addApplication } from '../redux/slices/applicationsSlice';
import { Card, ApplicationForm } from '../components';

const AddApplication = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = (formData) => {
    dispatch(addApplication(formData));
    navigate('/applications');
  };

  const handleCancel = () => {
    navigate('/applications');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 animate-fade-in">
          <h1 className="text-4xl font-black text-gray-900 dark:text-white">
            Add New Application
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2 font-medium">
            Fill in the details below to track your new job application
          </p>
        </div>

        <Card className="p-8 animate-slide-in">
          <ApplicationForm onSubmit={handleSubmit} onCancel={handleCancel} />
        </Card>
      </div>
    </div>
  );
};

export default AddApplication;
