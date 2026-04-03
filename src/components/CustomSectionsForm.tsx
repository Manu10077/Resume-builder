import { Plus, Trash2 } from 'lucide-react';
import { useResumeStore } from '../store/useResumeStore';

export function CustomSectionsForm() {
  const { customSections, addCustomSection, updateCustomSection, removeCustomSection } = useResumeStore();

  return (
    <div className="space-y-6">
      <div className="w-full flex justify-center mt-8">
        <button
          onClick={() => addCustomSection({
            id: crypto.randomUUID(),
            title: '',
            content: ''
          })}
          className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-700 font-medium bg-indigo-50 border border-indigo-100 hover:bg-indigo-100 px-4 py-2 rounded-lg transition-colors w-full justify-center"
        >
          <Plus className="w-4 h-4" /> Add Custom Section
        </button>
      </div>

      <div className="space-y-4">
        {customSections.map((section) => (
          <div key={section.id} className="p-5 border border-slate-200 rounded-xl bg-white shadow-sm space-y-4 custom-fade-in relative">
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <input
                type="text"
                value={section.title}
                onChange={(e) => updateCustomSection(section.id, 'title', e.target.value)}
                placeholder="Section Title (e.g. Projects)"
                className="font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:border-b-indigo-500 border-b border-transparent w-full mr-4 text-lg"
              />
              <button 
                onClick={() => removeCustomSection(section.id)} 
                className="text-slate-400 hover:text-red-500 p-1 transition-colors"
                title="Delete Section"
              >
                 <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <div>
              <textarea
                value={section.content}
                onChange={(e) => updateCustomSection(section.id, 'content', e.target.value)}
                placeholder="Describe this section..."
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none min-h-[100px] resize-y transition-shadow"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
