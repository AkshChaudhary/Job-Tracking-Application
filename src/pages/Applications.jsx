import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  setStatusFilter,
  setSearchTerm,
  setSortBy,
  deleteApplication,
} from '../redux/slices/applicationsSlice';
import {
  Card,
  StatusBadge,
  SearchBar,
  Pagination,
} from '../components';
import { filterApplications, paginateArray, formatDate } from '../utils/helpers';
import { SORT_OPTIONS } from '../utils/constants';

const Applications = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const applications = useSelector(state => state.applications.applications);
  const filters = useSelector(state => state.applications.filters);
  const [currentPage, setCurrentPage] = useState(1);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const itemsPerPage = 10;

  // Filter and sort applications
  const filteredApplications = useMemo(
    () => filterApplications(applications, filters),
    [applications, filters]
  );

  // Paginate
  const paginatedData = useMemo(() => {
    return paginateArray(filteredApplications, currentPage, itemsPerPage);
  }, [filteredApplications, currentPage]);

  const handleSearch = (searchTerm) => {
    dispatch(setSearchTerm(searchTerm));
    setCurrentPage(1);
  };

  const handleStatusFilter = (status) => {
    dispatch(setStatusFilter(status));
    setCurrentPage(1);
  };

  const handleSort = (sortBy) => {
    const sortOrder =
      filters.sortBy === sortBy && filters.sortOrder === 'desc' ? 'asc' : 'desc';
    dispatch(setSortBy({ sortBy, sortOrder }));
    setCurrentPage(1);
  };

  const handleDelete = (id) => {
    dispatch(deleteApplication(id));
    setDeleteConfirm(null);
    setCurrentPage(1);
  };

  const handleEdit = (id) => {
    navigate(`/edit-application/${id}`);
  };

  const handleViewDetails = (id) => {
    navigate(`/application/${id}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12 animate-fade-in">
          <div>
            <h1 className="text-4xl font-black text-gray-900 dark:text-white">
              Applications
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2 font-medium">
              Manage all your job applications in one place
            </p>
          </div>
          <button
            onClick={() => navigate('/add-application')}
            className="btn-primary px-6 py-3 text-base font-semibold hover-lift"
          >
            + New Application
          </button>
        </div>

        {/* Filters Section */}
        <Card className="p-6 mb-8 animate-slide-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {/* Search */}
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 uppercase tracking-wide">
                Search
              </label>
              <SearchBar onSearch={handleSearch} />
            </div>

            {/* Status Filter */}
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 uppercase tracking-wide">
                Status
              </label>
              <select
                value={filters.status}
                onChange={(e) => handleStatusFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
              >
                <option value="All">All Statuses</option>
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            {/* Sort */}
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 uppercase tracking-wide">
                Sort By
              </label>
              <select
                value={filters.sortBy}
                onChange={(e) => handleSort(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
              >
                {SORT_OPTIONS.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {filters.sortBy === 'dateApplied' && (
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 font-medium">
                  {filters.sortOrder === 'desc' ? '↓ Newest first' : '↑ Oldest first'}
                </p>
              )}
            </div>
          </div>

          <div className="text-sm font-semibold text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800/50 p-3 rounded-lg">
            📊 Showing {paginatedData.data.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0} to{' '}
            {Math.min(currentPage * itemsPerPage, paginatedData.totalItems)} of{' '}
            {paginatedData.totalItems} results
          </div>
        </Card>

        {/* Applications Table */}
        <Card className="overflow-hidden animate-slide-in">
          {paginatedData.data.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-800 border-b-2 border-gray-200 dark:border-gray-700">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                      Company
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                      Role
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                      Location
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                      Date Applied
                    </th>
                    <th className="px-6 py-4 text-center text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {paginatedData.data.map((app, index) => (
                    <tr
                      key={app.id}
                      className="hover:bg-blue-50 dark:hover:bg-gray-700/50 transition-all duration-200"
                      style={{
                        animation: `slideIn 0.3s ease-out ${index * 0.05}s both`,
                      }}
                    >
                      <td className="px-6 py-4 text-sm font-semibold text-gray-900 dark:text-white">
                        {app.companyName}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                        {app.role}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <StatusBadge status={app.status} />
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                        {app.location}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400 font-medium">
                        {formatDate(app.dateApplied)}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex justify-center gap-3">
                          <button
                            onClick={() => handleViewDetails(app.id)}
                            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200 font-bold text-sm transition-colors"
                          >
                            👁️ View
                          </button>
                          <button
                            onClick={() => handleEdit(app.id)}
                            className="text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-200 font-bold text-sm transition-colors"
                          >
                            ✏️ Edit
                          </button>
                          <button
                            onClick={() => setDeleteConfirm(app.id)}
                            className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-200 font-bold text-sm transition-colors"
                          >
                            🗑️ Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-12 text-center">
              <p className="text-gray-500 dark:text-gray-400 text-lg font-medium">
                No applications found. Try adjusting your search or filters.
              </p>
            </div>
          )}
        </Card>

        {/* Pagination */}
        {paginatedData.totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={paginatedData.totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="card-base p-6 max-w-sm animate-slide-in">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              ⚠️ Delete Application?
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Are you sure you want to delete this application? This action cannot be undone.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="btn-danger flex-1"
              >
                Delete
              </button>
              <button
                onClick={() => setDeleteConfirm(null)}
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

export default Applications;
