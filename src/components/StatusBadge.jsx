import React from 'react';

const StatusBadge = ({ status }) => {
  const statusClasses = {
    Applied: 'badge-applied',
    Interview: 'badge-interview',
    Offer: 'badge-offer',
    Rejected: 'badge-rejected',
  };

  return (
    <span className={`${statusClasses[status] || 'badge-base bg-gray-100 text-gray-800'}`}>
      {status}
    </span>
  );
};

export default StatusBadge;
