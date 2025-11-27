import React from 'react';
import { RESUME_DATA } from './constants';
import ResumeHeader from './components/ResumeHeader';
import Section from './components/Section';
import ExperienceItem from './components/ExperienceItem';
import ProjectItem from './components/ProjectItem';
import SkillSection from './components/SkillSection';
import { DownloadIcon, BriefcaseIcon, CodeIcon, LayersIcon, GraduationCapIcon } from './components/Icons';

const App: React.FC = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen py-10 print:py-0 print:bg-white bg-slate-50 flex justify-center font-sans antialiased">
      
      {/* Floating Action Button */}
      <button 
        onClick={handlePrint}
        className="fixed bottom-8 right-8 bg-slate-900 hover:bg-slate-800 text-white p-4 rounded-full shadow-2xl transition-all transform hover:scale-105 z-50 print:hidden flex items-center gap-2 font-medium"
        aria-label="Save as PDF"
      >
        <DownloadIcon className="w-5 h-5" />
        <span className="hidden md:inline">下载 PDF</span>
      </button>

      {/* Resume Container (A4 Proportions: 210mm x 297mm approx) */}
      <div className="w-full max-w-[210mm] bg-white shadow-xl print:shadow-none print:w-full print:max-w-none p-10 md:p-14 box-border mx-auto rounded-none md:rounded-lg">
        
        <ResumeHeader 
          name={RESUME_DATA.name}
          title={RESUME_DATA.title}
          contact={RESUME_DATA.contact}
        />

        {/* Summary Section - Highlighted */}
        <div className="mb-10 text-slate-600 leading-7 text-sm text-justify border-l-4 border-slate-900 pl-4 py-1 bg-slate-50">
            {RESUME_DATA.summary}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Column (Experience & Projects) - 2/3 Width */}
          <div className="lg:col-span-8 flex flex-col gap-2 order-2 lg:order-1">
            
            <Section title="工作经历" icon={<BriefcaseIcon className="w-4 h-4" />}>
              <div className="space-y-10">
                {RESUME_DATA.workHistory.map((job, idx) => (
                  <ExperienceItem key={idx} data={job} />
                ))}
              </div>
            </Section>

            <Section title="核心项目" icon={<LayersIcon className="w-4 h-4" />}>
              <div className="space-y-2">
                {RESUME_DATA.projects.map((project, idx) => (
                  <ProjectItem key={idx} data={project} />
                ))}
              </div>
            </Section>
          </div>

          {/* Sidebar Column (Skills, Education) - 1/3 Width */}
          <div className="lg:col-span-4 flex flex-col gap-10 order-1 lg:order-2">
            
            <Section title="专业技能" icon={<CodeIcon className="w-4 h-4" />}>
              <SkillSection skills={RESUME_DATA.skills} />
            </Section>

            <Section title="教育经历" icon={<GraduationCapIcon className="w-4 h-4" />}>
              {RESUME_DATA.education.map((edu, idx) => (
                <div key={idx} className="mb-4 bg-slate-50 p-4 rounded border border-slate-100">
                  <h4 className="font-bold text-slate-800 text-base">{edu.school}</h4>
                  <div className="text-sm text-slate-600 mt-1">{edu.major}</div>
                  <div className="text-sm text-slate-600">{edu.degree}</div>
                  <div className="text-xs text-slate-400 mt-2 font-mono">{edu.period}</div>
                </div>
              ))}
            </Section>

            <Section title="资格证书">
                <ul className="list-none space-y-2 text-sm text-slate-600">
                    {RESUME_DATA.certificates.map((cert, idx) => (
                        <li key={idx} className="flex items-center gap-2 bg-slate-50 p-2 rounded border border-slate-100">
                             <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                             {cert}
                        </li>
                    ))}
                </ul>
            </Section>
          </div>

        </div>
      </div>
    </div>
  );
};

export default App;