import React from 'react';

interface LessonSectionProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

export const LessonSection: React.FC<LessonSectionProps> = ({ title, icon, children }) => {
  return (
    <div className="border-t border-gray-700/50 pt-6">
      <h3 className="font-semibold text-xl text-gray-200 flex items-center gap-2 mb-3">
        {icon} {title}
      </h3>
      {children}
    </div>
  );
};