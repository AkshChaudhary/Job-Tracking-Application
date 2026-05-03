import React, { useMemo, Suspense, lazy } from 'react';
import { useSelector } from 'react-redux';
import { StatCard, Card } from '../components';
import { getStatusCounts, formatDate } from '../utils/helpers';

// Lazy load chart component
const ChartComponent = lazy(() => import('../components/Chart'));

const Dashboard = () => {
  const applications = useSelector(state => state.applications.applications);

  const stats = useMemo(() => getStatusCounts(applications), [applications]);

  const recentApplications = useMemo(() => {
    return [...applications]
      .sort((a, b) => new Date(b.dateApplied) - new Date(a.dateApplied))
      .slice(0, 5);
  }, [applications]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 animate-fade-in">
          <h1 className="text-4xl font-black text-gray-900 dark:text-white">
            Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2 font-medium">
            Welcome back! Here's your job application overview.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <StatCard
            label="Total Applications"
            value={stats.total}
            icon="📝"
            color="blue"
          />
          <StatCard
            label="Applied"
            value={stats.applied}
            icon="✅"
            color="blue"
          />
          <StatCard
            label="Interviews"
            value={stats.interview}
            icon="📞"
            color="yellow"
          />
          <StatCard
            label="Offers"
            value={stats.offer}
            icon="🎉"
            color="green"
          />
          <StatCard
            label="Rejected"
            value={stats.rejected}
            icon="❌"
            color="red"
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Suspense fallback={<Card className="p-6 h-80 flex items-center justify-center text-gray-500">Loading chart...</Card>}>
            <ChartComponent />
          </Suspense>
        </div>

        {/* Recent Applications */}
        <Card className="overflow-hidden animate-slide-in">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              📋 Recent Applications
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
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
                    Date Applied
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {recentApplications.length > 0 ? (
                  recentApplications.map((app, index) => (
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
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1 ${
                            app.status === 'Applied'
                              ? 'badge-applied'
                              : app.status === 'Interview'
                              ? 'badge-interview'
                              : app.status === 'Offer'
                              ? 'badge-offer'
                              : 'badge-rejected'
                          }`}
                        >
                          {app.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400 font-medium">
                        {formatDate(app.dateApplied)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="px-6 py-12 text-center">
                      <p className="text-gray-500 dark:text-gray-400 font-medium">
                        No applications yet. Start by adding your first application!
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
