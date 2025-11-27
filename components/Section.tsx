import React from 'react';

interface SectionProps {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

const Section: React.FC<SectionProps> = ({ title, icon, children, className = "" }) => {
  return (
    <section className={`mb-10 break-inside-avoid ${className}`}>
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-slate-900 text-white p-1.5 rounded-md shadow-sm">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-slate-900 tracking-wide">
          {title}
        </h3>
        <div className="flex-grow h-px bg-slate-200 ml-2"></div>
      </div>
      <div className="text-slate-700 leading-relaxed text-sm">
        {children}
      </div>
    </section>
  );
};

export default Section;