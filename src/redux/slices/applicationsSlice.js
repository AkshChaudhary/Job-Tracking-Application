import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  applications: JSON.parse(localStorage.getItem('applications')) || [],
  filters: {
    status: 'All',
    searchTerm: '',
    sortBy: 'dateApplied',
    sortOrder: 'desc',
  },
};

const applicationsSlice = createSlice({
  name: 'applications',
  initialState,
  reducers: {
    setApplications: (state, action) => {
      state.applications = action.payload;
      localStorage.setItem('applications', JSON.stringify(action.payload));
    },
    addApplication: (state, action) => {
      const newApplication = {
        ...action.payload,
        id: Date.now().toString(),
        dateApplied: action.payload.dateApplied || new Date().toISOString().split('T')[0],
      };
      state.applications.push(newApplication);
      localStorage.setItem('applications', JSON.stringify(state.applications));
    },
    updateApplication: (state, action) => {
      const index = state.applications.findIndex(app => app.id === action.payload.id);
      if (index !== -1) {
        state.applications[index] = action.payload;
        localStorage.setItem('applications', JSON.stringify(state.applications));
      }
    },
    deleteApplication: (state, action) => {
      state.applications = state.applications.filter(app => app.id !== action.payload);
      localStorage.setItem('applications', JSON.stringify(state.applications));
    },
    setStatusFilter: (state, action) => {
      state.filters.status = action.payload;
    },
    setSearchTerm: (state, action) => {
      state.filters.searchTerm = action.payload;
    },
    setSortBy: (state, action) => {
      state.filters.sortBy = action.payload.sortBy;
      state.filters.sortOrder = action.payload.sortOrder;
    },
    resetFilters: (state) => {
      state.filters = {
        status: 'All',
        searchTerm: '',
        sortBy: 'dateApplied',
        sortOrder: 'desc',
      };
    },
  },
});

export const {
  setApplications,
  addApplication,
  updateApplication,
  deleteApplication,
  setStatusFilter,
  setSearchTerm,
  setSortBy,
  resetFilters,
} = applicationsSlice.actions;

export default applicationsSlice.reducer;
