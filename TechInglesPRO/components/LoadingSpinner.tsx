import React from 'react';

interface LoadingSpinnerProps {
  className?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ className }) => {
  const defaultClasses = "animate-spin rounded-full border-b-2 border-gray-100 h-5 w-5";
  return <div className={className || defaultClasses}></div>;
};

export default LoadingSpinner;