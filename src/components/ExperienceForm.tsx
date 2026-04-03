import { Plus, Trash2 } from 'lucide-react';
import { useResumeStore } from '../store/useResumeStore';
import { AIPolishButton } from './AIPolishButton';

export function ExperienceForm() {
  const { experience, addExperience, updateExperience, removeExperience, addExperienceBullet, updateExperienceBullet, removeExperienceBullet } = useResumeStore();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-slate-800">Work Experience</h2>
        <button
          onClick={() => addExperience({
            id: crypto.randomUUID(),
            company: '',
            role: '',
            startDate: '',
            endDate: '',
            description: ['']
          })}
          className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-700 font-medium bg-indigo-50 px-2 py-1 rounded"
        >
          <Plus className="w-4 h-4" /> Add Job
        </button>
      </div>

      {experience.map((exp, index) => (
        <div key={exp.id} className="p-5 border border-slate-200 rounded-xl bg-white shadow-sm space-y-4">
          <div className="flex justify-between items-center border-b border-slate-100 pb-2">
            <h3 className="font-medium text-slate-800">Job {index + 1}</h3>
            <button onClick={() => removeExperience(exp.id)} className="text-slate-400 hover:text-red-500 p-1 transition-colors">
               <Trash2 className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 sm:col-span-1">
              <label className="block text-sm font-medium text-slate-700 mb-1">Company</label>
              <input
                type="text"
                value={exp.company}
                onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-shadow"
              />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
              <input
                type="text"
                value={exp.role}
                onChange={(e) => updateExperience(exp.id, 'role', e.target.value)}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-shadow"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Start Date</label>
              <input
                type="text"
                value={exp.startDate}
                onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                placeholder="e.g. Jan 2020"
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-shadow"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">End Date</label>
              <input
                type="text"
                value={exp.endDate}
                onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                placeholder="e.g. Present"
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-shadow"
              />
            </div>
          </div>
          
          <div className="pt-2">
            <div className="flex justify-between items-center mb-3">
              <label className="block text-sm font-medium text-slate-700">Accomplishments</label>
            </div>
            <div className="space-y-3">
              {exp.description.map((bullet, bIndex) => (
                <div key={bIndex} className="flex gap-2 items-start group">
                  <textarea
                    value={bullet}
                    onChange={(e) => updateExperienceBullet(exp.id, bIndex, e.target.value)}
                    placeholder="Describe your achievements..."
                    className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none min-h-[60px] resize-y transition-shadow"
                  />
                  <div className="flex flex-col gap-2 pt-1">
                    <AIPolishButton expId={exp.id} bulletIndex={bIndex} />
                    <button 
                      onClick={() => removeExperienceBullet(exp.id, bIndex)}
                      className="text-slate-300 hover:text-red-500 p-1 self-end transition-colors"
                      title="Remove Bullet"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
              <button
                onClick={() => addExperienceBullet(exp.id)}
                className="text-sm text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1 mt-2"
              >
                <Plus className="w-3 h-3" /> Add Bullet
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
