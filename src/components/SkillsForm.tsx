import { Plus, X } from 'lucide-react';
import { useResumeStore } from '../store/useResumeStore';
import { useState } from 'react';

export function SkillsForm() {
  const { skills, addSkill, removeSkill } = useResumeStore();
  const [newSkill, setNewSkill] = useState('');

  const handleAdd = () => {
    if (newSkill.trim()) {
      addSkill(newSkill.trim());
      setNewSkill('');
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-slate-800">Skills</h2>
      <div className="bg-white p-5 border border-slate-200 rounded-xl shadow-sm space-y-4">
        <div className="flex flex-wrap gap-2">
          {skills.map((skill, index) => (
            <div key={index} className="flex items-center gap-1 bg-slate-100 px-3 py-1.5 rounded-md text-sm font-medium border border-slate-200">
              {skill}
              <button onClick={() => removeSkill(index)} className="text-slate-400 hover:text-red-500 transition-colors ml-1">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            placeholder="Add a skill (e.g. React)"
            className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-shadow"
          />
          <button
            onClick={handleAdd}
            className="bg-indigo-50 text-indigo-600 hover:bg-indigo-100 px-3 py-2 rounded-md font-medium text-sm transition-colors flex items-center gap-1"
          >
            <Plus className="w-4 h-4" /> Add
          </button>
        </div>
      </div>
    </div>
  );
}
