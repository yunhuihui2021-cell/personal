import React from 'react';
import { WorkExperience } from '../types';

interface ExperienceItemProps {
  data: WorkExperience;
}

const ExperienceItem: React.FC<ExperienceItemProps> = ({ data }) => {
  return (
    <div className="mb-6 last:mb-0 break-inside-avoid">
      <div className="flex flex-col sm:flex-row justify-between sm:items-baseline mb-2">
        <h4 className="font-bold text-slate-800 text-base">{data.company}</h4>
        <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">{data.period}</span>
      </div>
      <div className="text-sm font-medium text-accent mb-2">{data.role}</div>
      <ul className="list-disc list-outside ml-4 space-y-1.5 text-slate-600 text-sm">
        {data.description.map((point, idx) => (
          <li key={idx} className="pl-1">{point}</li>
        ))}
      </ul>
    </div>
  );
};

export default ExperienceItem;