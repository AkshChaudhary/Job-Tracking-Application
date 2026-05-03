export const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const formatDateForInput = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toISOString().split('T')[0];
};

export const getStatusCounts = (applications) => {
  return {
    total: applications.length,
    applied: applications.filter(app => app.status === 'Applied').length,
    interview: applications.filter(app => app.status === 'Interview').length,
    offer: applications.filter(app => app.status === 'Offer').length,
    rejected: applications.filter(app => app.status === 'Rejected').length,
  };
};

export const filterApplications = (applications, filters) => {
  let filtered = [...applications];

  // Filter by status
  if (filters.status !== 'All') {
    filtered = filtered.filter(app => app.status === filters.status);
  }

  // Filter by search term
  if (filters.searchTerm.trim()) {
    const searchLower = filters.searchTerm.toLowerCase();
    filtered = filtered.filter(
      app =>
        app.companyName.toLowerCase().includes(searchLower) ||
        app.role.toLowerCase().includes(searchLower)
    );
  }

  // Sort
  filtered.sort((a, b) => {
    let aVal = a[filters.sortBy];
    let bVal = b[filters.sortBy];

    if (filters.sortBy === 'dateApplied') {
      aVal = new Date(aVal);
      bVal = new Date(bVal);
    } else if (typeof aVal === 'string') {
      aVal = aVal.toLowerCase();
      bVal = bVal.toLowerCase();
    }

    if (filters.sortOrder === 'asc') {
      return aVal > bVal ? 1 : -1;
    } else {
      return aVal < bVal ? 1 : -1;
    }
  });

  return filtered;
};

export const paginateArray = (array, pageNumber, itemsPerPage) => {
  const startIndex = (pageNumber - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  return {
    data: array.slice(startIndex, endIndex),
    totalPages: Math.ceil(array.length / itemsPerPage),
    totalItems: array.length,
  };
};
