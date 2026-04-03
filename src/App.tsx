import { FormPane } from './components/FormPane';
import { PreviewPane } from './components/PreviewPane';
import { Printer } from 'lucide-react';

function App() {
  return (
    <div className="h-screen w-full flex overflow-hidden bg-slate-50 print:block print:h-auto print:bg-white text-slate-800">
      {/* Left Pane - Form (hidden when printing) */}
      <div className="w-[45%] min-w-[450px] max-w-[600px] h-full print:hidden z-10 shadow-xl relative bg-white">
        <FormPane />
      </div>

      {/* Right Pane - Live A4 Preview */}
      <div className="flex-1 h-full relative print:w-full print:h-full overflow-hidden bg-slate-200">
        <PreviewPane />
        
        {/* Floating Print Button */}
        <button
          onClick={() => window.print()}
          className="absolute bottom-8 right-8 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-full shadow-lg shadow-indigo-500/30 font-medium tracking-wide flex items-center print:hidden transition-transform hover:scale-105 active:scale-95 z-50"
        >
          <Printer className="w-5 h-5 mr-2" />
          Download PDF
        </button>
      </div>
    </div>
  );
}

export default App;
