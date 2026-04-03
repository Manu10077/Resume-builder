import { Plus, Trash2 } from 'lucide-react';
import { useResumeStore } from '../store/useResumeStore';

export function EducationForm() {
  const { education, addEducation, updateEducation, removeEducation } = useResumeStore();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-slate-800">Education</h2>
        <button
          onClick={() => addEducation({
            id: crypto.randomUUID(),
            school: '',
            degree: '',
            graduationYear: ''
          })}
          className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-700 font-medium bg-indigo-50 px-2 py-1 rounded"
        >
          <Plus className="w-4 h-4" /> Add Education
        </button>
      </div>

      {education.map((edu, index) => (
        <div key={edu.id} className="p-5 border border-slate-200 rounded-xl bg-white shadow-sm space-y-4">
          <div className="flex justify-between items-center border-b border-slate-100 pb-2">
            <h3 className="font-medium text-slate-800">School {index + 1}</h3>
            <button onClick={() => removeEducation(edu.id)} className="text-slate-400 hover:text-red-500 p-1 transition-colors">
               <Trash2 className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">School / University</label>
              <input
                type="text"
                value={edu.school}
                onChange={(e) => updateEducation(edu.id, 'school', e.target.value)}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-shadow"
                placeholder="e.g. University of Technology"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Degree</label>
              <input
                type="text"
                value={edu.degree}
                onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-shadow"
                placeholder="e.g. B.S. Computer Science"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Graduation Year</label>
              <input
                type="text"
                value={edu.graduationYear}
                onChange={(e) => updateEducation(edu.id, 'graduationYear', e.target.value)}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-shadow"
                placeholder="e.g. 2024"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
