import React from 'react';
import { SkillGroup } from '../types';

interface SkillSectionProps {
  skills: SkillGroup[];
}

const SkillSection: React.FC<SkillSectionProps> = ({ skills }) => {
  return (
    <div className="grid grid-cols-1 gap-4">
      {skills.map((group, idx) => (
        <div key={idx} className="break-inside-avoid">
          <h5 className="font-semibold text-slate-800 text-sm mb-2 border-l-4 border-accent pl-2">{group.category}</h5>
          <div className="flex flex-wrap gap-2">
            {group.items.map((skill, sIdx) => (
              <span key={sIdx} className="inline-block bg-slate-100 text-slate-700 text-xs px-2.5 py-1 rounded-md font-medium print:bg-transparent print:border print:border-slate-300">
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default SkillSection;