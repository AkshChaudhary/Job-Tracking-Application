import React, { useState, useEffect } from 'react';
import { APPLICATION_STATUS } from '../utils/constants';
import { validateApplicationForm, validateEmail } from '../utils/validation';

const ApplicationForm = ({ application, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState(
    application || {
      companyName: '',
      role: '',
      status: APPLICATION_STATUS.APPLIED,
      dateApplied: new Date().toISOString().split('T')[0],
      location: '',
      notes: '',
    }
  );

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { isValid, errors: validationErrors } = validateApplicationForm(formData);

    if (isValid) {
      onSubmit(formData);
    } else {
      setErrors(validationErrors);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Company Name */}
        <div className="space-y-2">
          <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
            Company Name *
          </label>
          <input
            type="text"
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
              errors.companyName ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
            }`}
            placeholder="e.g., Google"
          />
          {errors.companyName && (
            <p className="text-red-500 text-sm font-medium flex items-center gap-1">
              ✕ {errors.companyName}
            </p>
          )}
        </div>

        {/* Role */}
        <div className="space-y-2">
          <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
            Role *
          </label>
          <input
            type="text"
            name="role"
            value={formData.role}
            onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
              errors.role ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
            }`}
            placeholder="e.g., Senior Frontend Engineer"
          />
          {errors.role && (
            <p className="text-red-500 text-sm font-medium flex items-center gap-1">
              ✕ {errors.role}
            </p>
          )}
        </div>

        {/* Status */}
        <div className="space-y-2">
          <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
            Status *
          </label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all font-medium ${
              errors.status ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
            }`}
          >
            {Object.values(APPLICATION_STATUS).map(status => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
          {errors.status && (
            <p className="text-red-500 text-sm font-medium flex items-center gap-1">
              ✕ {errors.status}
            </p>
          )}
        </div>

        {/* Date Applied */}
        <div className="space-y-2">
          <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
            Date Applied *
          </label>
          <input
            type="date"
            name="dateApplied"
            value={formData.dateApplied}
            onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all font-medium ${
              errors.dateApplied ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
            }`}
          />
          {errors.dateApplied && (
            <p className="text-red-500 text-sm font-medium flex items-center gap-1">
              ✕ {errors.dateApplied}
            </p>
          )}
        </div>

        {/* Location */}
        <div className="md:col-span-2 space-y-2">
          <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
            Location *
          </label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
              errors.location ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
            }`}
            placeholder="e.g., San Francisco, CA"
          />
          {errors.location && (
            <p className="text-red-500 text-sm font-medium flex items-center gap-1">
              ✕ {errors.location}
            </p>
          )}
        </div>
      </div>

      {/* Notes */}
      <div className="space-y-2">
        <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
          Notes
        </label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          rows={4}
          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          placeholder="Add any notes or details about this application..."
        />
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <button
          type="submit"
          className="btn-primary flex-1 py-3 text-base font-semibold hover-lift"
        >
          {application ? '💾 Update Application' : '➕ Add Application'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="btn-secondary flex-1 py-3 text-base font-semibold hover-lift"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default ApplicationForm;
