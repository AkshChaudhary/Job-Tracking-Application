import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';
import {
  setApplications,
  addApplication,
  updateApplication,
  deleteApplication,
} from '../redux/slices/applicationsSlice';

export const useApplications = () => {
  const dispatch = useDispatch();
  const applications = useSelector(state => state.applications.applications);
  const filters = useSelector(state => state.applications.filters);

  const handleAddApplication = useCallback(
    (application) => {
      dispatch(addApplication(application));
    },
    [dispatch]
  );

  const handleUpdateApplication = useCallback(
    (application) => {
      dispatch(updateApplication(application));
    },
    [dispatch]
  );

  const handleDeleteApplication = useCallback(
    (id) => {
      dispatch(deleteApplication(id));
    },
    [dispatch]
  );

  const handleSetApplications = useCallback(
    (apps) => {
      dispatch(setApplications(apps));
    },
    [dispatch]
  );

  return {
    applications,
    filters,
    handleAddApplication,
    handleUpdateApplication,
    handleDeleteApplication,
    handleSetApplications,
  };
};
