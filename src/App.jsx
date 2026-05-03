import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setApplications } from './redux/slices/applicationsSlice';
import {
  ErrorBoundary,
  Navigation,
  ProtectedRoute,
} from './components';
import {
  Home,
  Login,
  Dashboard,
  Applications,
  AddApplication,
  EditApplication,
  ApplicationDetails,
  NotFound,
} from './pages';
import mockApplications from './data/mockApplications.json';

function App() {
  const dispatch = useDispatch();
  const { darkMode } = useSelector(state => state.theme);

  // Initialize mock data on first load
  useEffect(() => {
    const applications = JSON.parse(localStorage.getItem('applications'));
    if (!applications) {
      dispatch(setApplications(mockApplications));
    }
  }, [dispatch]);

  // Apply dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <ErrorBoundary>
      <Router>
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/applications"
            element={
              <ProtectedRoute>
                <Applications />
              </ProtectedRoute>
            }
          />
          <Route
            path="/add-application"
            element={
              <ProtectedRoute>
                <AddApplication />
              </ProtectedRoute>
            }
          />
          <Route
            path="/edit-application/:id"
            element={
              <ProtectedRoute>
                <EditApplication />
              </ProtectedRoute>
            }
          />
          <Route
            path="/application/:id"
            element={
              <ProtectedRoute>
                <ApplicationDetails />
              </ProtectedRoute>
            }
          />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
