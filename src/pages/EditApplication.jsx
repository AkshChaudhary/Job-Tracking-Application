import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { updateApplication } from '../redux/slices/applicationsSlice';
import { Card, ApplicationForm } from '../components';

const EditApplication = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const application = useSelector(state =>
    state.applications.applications.find(app => app.id === id)
  );

  if (!application) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Application not found
          </h1>
          <button
            onClick={() => navigate('/applications')}
            className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            Back to Applications
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = (formData) => {
    dispatch(updateApplication({ ...formData, id }));
    navigate(`/application/${id}`);
  };

  const handleCancel = () => {
    navigate(`/application/${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          Edit Application
        </h1>

        <Card className="p-8">
          <ApplicationForm
            application={application}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
          />
        </Card>
      </div>
    </div>
  );
};

export default EditApplication;
