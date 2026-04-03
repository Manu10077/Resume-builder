import { useResumeStore } from '../store/useResumeStore';
import { ExperienceForm } from './ExperienceForm';
import { EducationForm } from './EducationForm';
import { SkillsForm } from './SkillsForm';
import { CustomSectionsForm } from './CustomSectionsForm';

export function FormPane() {
  const { personalInfo, updatePersonalInfo, theme, updateTheme } = useResumeStore();

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-6 sm:space-y-10 bg-slate-50 lg:border-r border-slate-200 custom-scrollbar">
      
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">ElevateCV ✨</h1>
        <p className="text-slate-500 text-sm mb-6">Build a professional resume instantly.</p>
        
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex justify-between items-center">
          <span className="text-sm font-medium text-slate-700 font-semibold">Typography Theme</span>
          <div className="flex bg-slate-100 rounded-lg p-1">
            <button
              onClick={() => updateTheme('Classic Serif')}
              className={`px-3 py-1.5 text-sm rounded-md transition-all ${theme === 'Classic Serif' ? 'bg-white shadow-sm font-medium text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Classic Serif
            </button>
            <button
              onClick={() => updateTheme('Modern Sans')}
              className={`px-3 py-1.5 text-sm rounded-md transition-all ${theme === 'Modern Sans' ? 'bg-white shadow-sm font-medium text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Modern Sans
            </button>
          </div>
        </div>
      </div>

      <section>
        <h2 className="text-xl font-semibold text-slate-800 mb-4">Personal Info</h2>
        <div className="bg-white p-4 sm:p-5 border border-slate-200 rounded-xl shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
            <input
              type="text"
              value={personalInfo.fullName}
              onChange={(e) => updatePersonalInfo('fullName', e.target.value)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-shadow"
            />
          </div>
          <div className="col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">Job Title</label>
            <input
              type="text"
              value={personalInfo.jobTitle}
              onChange={(e) => updatePersonalInfo('jobTitle', e.target.value)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-shadow"
            />
          </div>
          <div className="col-span-1 sm:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input
              type="email"
              value={personalInfo.email}
              onChange={(e) => updatePersonalInfo('email', e.target.value)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-shadow"
            />
          </div>
          <div className="col-span-1 sm:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
            <input
              type="tel"
              value={personalInfo.phone}
              onChange={(e) => updatePersonalInfo('phone', e.target.value)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-shadow"
            />
          </div>
          <div className="col-span-1 sm:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">LinkedIn</label>
            <input
              type="text"
              value={personalInfo.linkedin}
              onChange={(e) => updatePersonalInfo('linkedin', e.target.value)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-shadow"
            />
          </div>
          <div className="col-span-1 sm:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">Professional Summary</label>
            <textarea
              value={personalInfo.summary}
              onChange={(e) => updatePersonalInfo('summary', e.target.value)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none min-h-[100px] resize-y transition-shadow"
            />
          </div>
        </div>
      </section>

      <ExperienceForm />
      <EducationForm />
      <SkillsForm />
      <CustomSectionsForm />
    </div>
  );
}
