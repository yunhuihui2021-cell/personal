import React from 'react';
import { ContactInfo } from '../types';
import { PhoneIcon, MapPinIcon, GithubIcon, BriefcaseIcon } from './Icons';

interface ResumeHeaderProps {
  name: string;
  title: string;
  contact: ContactInfo;
}

const ResumeHeader: React.FC<ResumeHeaderProps> = ({ name, title, contact }) => {
  return (
    <header className="mb-10">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-baseline border-b border-slate-200 pb-4">
            <div>
                <h1 className="text-5xl font-bold text-slate-900 tracking-tight mb-2">{name}</h1>
                <h2 className="text-xl text-slate-500 font-normal">{title}</h2>
            </div>
            <div className="mt-4 md:mt-0 text-right hidden md:block">
               {/* Optional: Add a subtle quote or status here if needed, currently empty for minimalism */}
            </div>
        </div>
        
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-slate-600 font-medium">
          <div className="flex items-center gap-2">
            <span className="bg-slate-100 p-1.5 rounded-full"><BriefcaseIcon className="w-3.5 h-3.5 text-slate-600" /></span>
            <span>{contact.experience}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="bg-slate-100 p-1.5 rounded-full"><PhoneIcon className="w-3.5 h-3.5 text-slate-600" /></span>
            <span>{contact.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="bg-slate-100 p-1.5 rounded-full"><MapPinIcon className="w-3.5 h-3.5 text-slate-600" /></span>
            <span>{contact.location}</span>
          </div>
          {contact.github && (
            <div className="flex items-center gap-2">
              <span className="bg-slate-100 p-1.5 rounded-full"><GithubIcon className="w-3.5 h-3.5 text-slate-600" /></span>
              <a href={`https://${contact.github}`} target="_blank" rel="noopener noreferrer" className="hover:text-accent hover:underline decoration-1 underline-offset-4">
                {contact.github}
              </a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default ResumeHeader;