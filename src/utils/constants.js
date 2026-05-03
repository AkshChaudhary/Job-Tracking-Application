export const APPLICATION_STATUS = {
  APPLIED: 'Applied',
  INTERVIEW: 'Interview',
  OFFER: 'Offer',
  REJECTED: 'Rejected',
};

export const STATUS_COLORS = {
  Applied: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  Interview: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  Offer: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  Rejected: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
};

export const STATUS_BORDER_COLORS = {
  Applied: 'border-blue-300',
  Interview: 'border-yellow-300',
  Offer: 'border-green-300',
  Rejected: 'border-red-300',
};

export const SORT_OPTIONS = [
  { value: 'dateApplied', label: 'Date Applied' },
  { value: 'companyName', label: 'Company Name' },
  { value: 'status', label: 'Status' },
];

export const MOCK_USER = {
  id: '1',
  email: 'user@example.com',
  name: 'John Doe',
};
