import { useResumeStore } from '../store/useResumeStore';

export function PreviewPane() {
  const { personalInfo, experience, education, skills, customSections, theme } = useResumeStore();

  const isSerif = theme === 'Classic Serif';
  const fontFamilyClass = isSerif ? 'font-serif' : 'font-sans';

  return (
    <div className="flex-1 overflow-auto bg-slate-200 p-2 sm:p-8 flex justify-center print:p-0 print:bg-white print:overflow-visible">
      
      {/* A4 Paper Container */}
      <div 
        className={`bg-white w-[210mm] min-h-[297mm] shadow-2xl p-8 sm:p-12 print:shadow-none print:w-full print:p-0 print:m-0 print:overflow-visible ${fontFamilyClass} shrink-0 origin-top transform scale-[0.45] sm:scale-[0.7] md:scale-90 lg:scale-[0.8] xl:scale-100 print:scale-100 transition-transform mb-[600px] sm:mb-[200px] lg:mb-0`}
      >
        <header className="border-b-2 border-slate-800 pb-6 mb-6">
          <h1 className={`text-4xl font-bold text-slate-900 mb-2 ${isSerif ? 'tracking-tight' : 'tracking-wide'}`}>
            {personalInfo.fullName || 'Your Name'}
          </h1>
          <p className="text-xl text-slate-600 mb-3">{personalInfo.jobTitle}</p>
          <div className="flex flex-wrap gap-4 text-sm text-slate-500">
            {personalInfo.email && <span>{personalInfo.email}</span>}
            {personalInfo.phone && <span>• {personalInfo.phone}</span>}
            {personalInfo.linkedin && <span>• {personalInfo.linkedin}</span>}
          </div>
        </header>

        {personalInfo.summary && (
          <section className="mb-8">
            <h2 className="text-lg font-bold text-slate-800 uppercase tracking-widest mb-3 pb-1 border-b border-slate-300">
              Professional Summary
            </h2>
            <p className="text-slate-700 leading-relaxed text-[15px]">
              {personalInfo.summary}
            </p>
          </section>
        )}

        {experience.length > 0 && (
          <section className="mb-8">
            <h2 className="text-lg font-bold text-slate-800 uppercase tracking-widest mb-4 pb-1 border-b border-slate-300">
              Work Experience
            </h2>
            <div className="space-y-6">
              {experience.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="text-lg font-bold text-slate-800">{exp.role}</h3>
                    <span className="text-sm font-medium text-slate-500 whitespace-nowrap">
                      {exp.startDate} {exp.startDate && exp.endDate && '-'} {exp.endDate}
                    </span>
                  </div>
                  <p className="text-md font-medium text-indigo-700 mb-2">{exp.company}</p>
                  <ul className="list-disc list-outside ml-5 space-y-1 text-slate-700 text-[15px]">
                    {exp.description.filter(d => d.trim() !== '').map((desc, i) => (
                      <li key={i} className="pl-1 relative leading-relaxed">{desc}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {education.length > 0 && (
          <section className="mb-8">
            <h2 className="text-lg font-bold text-slate-800 uppercase tracking-widest mb-4 pb-1 border-b border-slate-300">
              Education
            </h2>
            <div className="space-y-4">
              {education.map(edu => (
                <div key={edu.id} className="flex justify-between items-baseline">
                  <div>
                    <h3 className="text-md font-bold text-slate-800">{edu.degree}</h3>
                    <p className="text-slate-600 text-[15px]">{edu.school}</p>
                  </div>
                  <span className="text-sm font-medium text-slate-500">
                    {edu.graduationYear}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {skills.length > 0 && (
          <section className={customSections.length > 0 ? "mb-8" : ""}>
            <h2 className="text-lg font-bold text-slate-800 uppercase tracking-widest mb-4 pb-1 border-b border-slate-300">
              Skills
            </h2>
            <div className="flex flex-wrap gap-2 text-slate-700">
              {skills.map((skill, index) => (
                <span key={index} className="bg-slate-100 px-3 py-1 rounded-md text-[14px] font-medium border border-slate-200">
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {customSections.map(section => section.content.trim() !== '' && (
          <section key={section.id} className="mb-8 last:mb-0">
            <h2 className="text-lg font-bold text-slate-800 uppercase tracking-widest mb-4 pb-1 border-b border-slate-300">
              {section.title || 'Custom Section'}
            </h2>
            <div className="text-slate-700 leading-relaxed text-[15px] whitespace-pre-wrap">
              {section.content}
            </div>
          </section>
        ))}

      </div>
    </div>
  );
}
