import React from 'react';
import Card from './Card';

const StatCard = ({ label, value, icon, color = 'blue' }) => {
  const colorClasses = {
    blue: 'bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800 text-blue-600 dark:text-blue-300 shadow-glow',
    green: 'bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900 dark:to-green-800 text-green-600 dark:text-green-300 shadow-glow-green',
    yellow: 'bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900 dark:to-yellow-800 text-yellow-600 dark:text-yellow-300',
    red: 'bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900 dark:to-red-800 text-red-600 dark:text-red-300 shadow-glow-red',
  };

  return (
    <Card className="p-6 hover-lift group">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">
            {label}
          </p>
          <p className="text-4xl font-black text-gray-900 dark:text-white mt-2 group-hover:gradient-text transition-all">
            {value}
          </p>
        </div>
        <div className={`text-4xl p-5 rounded-2xl ${colorClasses[color]} transition-all duration-300 group-hover:scale-110`}>
          {icon}
        </div>
      </div>
    </Card>
  );
};

export default StatCard;
