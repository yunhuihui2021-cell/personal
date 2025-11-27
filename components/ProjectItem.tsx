import React from 'react';
import { Project } from '../types';

interface ProjectItemProps {
  data: Project;
}

const ProjectItem: React.FC<ProjectItemProps> = ({ data }) => {
  return (
    <div className="mb-8 last:mb-0 break-inside-avoid relative pl-4 border-l-2 border-slate-200 hover:border-accent transition-colors duration-300">
      <div className="flex flex-col sm:flex-row justify-between sm:items-baseline mb-2">
        <h4 className="font-bold text-slate-800 text-base">{data.name}</h4>
        <span className="text-xs font-mono text-slate-400">{data.period}</span>
      </div>
      
      <div className="flex flex-wrap gap-2 mb-3">
        <span className="text-[10px] font-bold uppercase tracking-wider text-white bg-slate-400 px-2 py-0.5 rounded-sm">
            {data.role}
        </span>
        {data.techStack.map((tech, idx) => (
            <span key={idx} className="text-[10px] font-medium text-slate-600 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-sm">
                {tech}
            </span>
        ))}
      </div>
      
      <p className="text-sm text-slate-700 mb-3 leading-relaxed">{data.description}</p>
      
      <ul className="space-y-1.5 text-slate-600 text-sm">
        {data.achievements.map((achievement, idx) => (
          <li key={idx} className="flex items-start gap-2">
            <span className="text-slate-300 mt-1.5 text-[8px]">●</span>
            <span className="flex-1">{achievement}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProjectItem;