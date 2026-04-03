import { useState } from 'react';
import { FormPane } from './components/FormPane';
import { PreviewPane } from './components/PreviewPane';
import { Printer, Edit3, Eye } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');

  return (
    <div className="h-[100dvh] w-full flex flex-col lg:flex-row overflow-hidden bg-slate-50 print:block print:h-auto print:bg-white text-slate-800">
      
      {/* Tab Navigation (Mobile Only) */}
      <div className="flex lg:hidden bg-white border-b border-slate-200 print:hidden z-20 shrink-0 shadow-sm">
        <button
          onClick={() => setActiveTab('edit')}
          className={`flex-1 py-3 flex items-center justify-center gap-2 font-medium transition-colors ${activeTab === 'edit' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          <Edit3 className="w-4 h-4" /> Edit Details
        </button>
        <button
          onClick={() => setActiveTab('preview')}
          className={`flex-1 py-3 flex items-center justify-center gap-2 font-medium transition-colors ${activeTab === 'preview' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-500 hover:bg-slate-50'}`}
        >
          <Eye className="w-4 h-4" /> Live Preview
        </button>
      </div>

      {/* Left Pane - Form (hidden when printing) */}
      <div className={`${activeTab === 'edit' ? 'flex' : 'hidden'} lg:flex w-full lg:w-[45%] lg:min-w-[450px] lg:max-w-[600px] h-full print:hidden z-10 lg:shadow-xl relative bg-white flex-col overflow-hidden`}>
        <FormPane />
      </div>

      {/* Right Pane - Live A4 Preview */}
      <div className={`${activeTab === 'preview' ? 'flex' : 'hidden'} lg:flex flex-1 h-full relative print:block print:w-full print:h-full overflow-hidden bg-slate-200 lg:bg-slate-200 flex-col`}>
        <PreviewPane />
        
        {/* Floating Print Button */}
        <button
          onClick={() => window.print()}
          className="absolute bottom-6 lg:bottom-8 right-6 lg:right-8 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-full shadow-lg shadow-indigo-500/30 font-medium tracking-wide flex items-center print:hidden transition-transform hover:scale-105 active:scale-95 z-50"
        >
          <Printer className="w-5 h-5 mr-2" />
          Download PDF
        </button>
      </div>
    </div>
  );
}

export default App;
