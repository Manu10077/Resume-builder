import { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import { useResumeStore } from '../store/useResumeStore';

interface Props {
  expId: string;
  bulletIndex: number;
}

export function AIPolishButton({ expId, bulletIndex }: Props) {
  const [isProcessing, setIsProcessing] = useState(false);
  const polishExperienceBullet = useResumeStore(state => state.polishExperienceBullet);

  const handlePolish = async () => {
    setIsProcessing(true);
    await polishExperienceBullet(expId, bulletIndex);
    setIsProcessing(false);
  };

  return (
    <button
      onClick={handlePolish}
      disabled={isProcessing}
      className={`flex items-center gap-1 px-2 py-1 text-xs rounded transition-colors ${
        isProcessing 
          ? 'bg-indigo-100 text-indigo-400 cursor-not-allowed'
          : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'
      }`}
      title="Enhance with AI"
    >
      {isProcessing ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
      {isProcessing ? 'Processing' : 'AI Polish'}
    </button>
  );
}
