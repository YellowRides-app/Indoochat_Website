import React from 'react';

interface LanguagePillProps {
  flag: string;
  name: string;
  speakers: string;
  colorClass?: string;
}

const LanguagePill: React.FC<LanguagePillProps> = ({ flag, name, speakers, colorClass = 'bg-white' }) => {
  return (
    <div className={`flex items-center gap-2 px-4 py-2 rounded-full border border-gray-100 shadow-sm whitespace-nowrap mb-3 ${colorClass} hover:shadow-md transition-shadow cursor-default`}>
      <span className="text-lg">{flag}</span>
      <span className="font-medium text-sm text-gray-800">{name}</span>
      <span className="text-gray-400 text-xs px-1">•</span>
      <span className="text-gray-500 text-xs">{speakers}</span>
    </div>
  );
};

export default LanguagePill;
