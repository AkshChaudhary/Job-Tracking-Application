import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { deleteApplication } from '../redux/slices/applicationsSlice';
import { Card, StatusBadge } from '../components';
import { formatDate } from '../utils/helpers';

const ApplicationDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [deleteConfirm, setDeleteConfirm] = React.useState(false);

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

  const handleDelete = () => {
    dispatch(deleteApplication(id));
    navigate('/applications');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate('/applications')}
          className="mb-8 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-bold text-base flex items-center gap-2 transition-colors"
        >
          ← Back to Applications
        </button>

        <Card className="p-8 animate-fade-in">
          <div className="flex justify-between items-start mb-10 pb-8 border-b border-gray-200 dark:border-gray-700">
            <div>
              <h1 className="text-4xl font-black text-gray-900 dark:text-white mb-2">
                {application.companyName}
              </h1>
              <p className="text-2xl text-gray-600 dark:text-gray-400 font-semibold">
                {application.role}
              </p>
            </div>
            <StatusBadge status={application.status} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10 pb-10 border-b border-gray-200 dark:border-gray-700">
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
                📍 Location
              </h3>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {application.location}
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
                📅 Date Applied
              </h3>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatDate(application.dateApplied)}
              </p>
            </div>
          </div>

          {application.notes && (
            <div className="mb-10 pb-10 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-4 uppercase tracking-wide">
                📝 Notes
              </h3>
              <div className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 p-6 rounded-xl">
                <p className="text-gray-900 dark:text-white whitespace-pre-wrap font-medium leading-relaxed">
                  {application.notes}
                </p>
              </div>
            </div>
          )}

          <div className="flex gap-4">
            <button
              onClick={() => navigate(`/edit-application/${id}`)}
              className="btn-primary flex-1 py-3 text-base font-semibold hover-lift"
            >
              ✏️ Edit
            </button>
            <button
              onClick={() => setDeleteConfirm(true)}
              className="btn-danger flex-1 py-3 text-base font-semibold hover-lift"
            >
              🗑️ Delete
            </button>
            <button
              onClick={() => navigate('/applications')}
              className="btn-secondary flex-1 py-3 text-base font-semibold hover-lift"
            >
              Back
            </button>
          </div>
        </Card>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="card-base p-6 max-w-sm animate-slide-in">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              ⚠️ Delete Application?
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 font-medium">
              Are you sure you want to delete this application? This action cannot be undone.
            </p>
            <div className="flex gap-4">
              <button
                onClick={handleDelete}
                className="btn-danger flex-1"
              >
                Delete
              </button>
              <button
                onClick={() => setDeleteConfirm(false)}
                className="btn-secondary flex-1"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApplicationDetails;
