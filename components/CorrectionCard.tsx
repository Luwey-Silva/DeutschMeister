
import React, { useState } from 'react';
import { Correction } from '../types';

interface CorrectionCardProps {
  correction: Correction;
}

const CorrectionCard: React.FC<CorrectionCardProps> = ({ correction }) => {
  const [showExplanation, setShowExplanation] = useState(false);

  const getBadgeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'grammatik': return 'bg-orange-100 text-orange-700';
      case 'rechtschreibung': return 'bg-red-100 text-red-700';
      case 'stil': return 'bg-blue-100 text-blue-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden transition-all hover:shadow-md">
      <div className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2 flex-1">
          <div className="flex items-center gap-2">
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${getBadgeColor(correction.errorType)}`}>
              {correction.errorType}
            </span>
            <span className="text-red-400 line-through text-sm font-medium">{correction.original}</span>
            <svg className="w-4 h-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            <span className="text-green-600 font-bold">{correction.corrected}</span>
          </div>
        </div>
        
        <button 
          onClick={() => setShowExplanation(!showExplanation)}
          className="text-indigo-600 text-sm font-semibold hover:bg-indigo-50 px-3 py-1 rounded-lg transition-colors flex items-center gap-1"
        >
          {showExplanation ? 'Zuklappen' : 'Warum?'}
          <svg className={`w-4 h-4 transition-transform ${showExplanation ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
        </button>
      </div>

      {showExplanation && (
        <div className="bg-slate-50 p-4 border-t border-slate-100 space-y-3 animate-fadeIn">
          <div>
            <h4 className="text-xs font-bold text-slate-500 uppercase mb-1">Erklärung</h4>
            <p className="text-slate-700 text-sm leading-relaxed">{correction.explanation}</p>
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-500 uppercase mb-1">Regel & Tipp</h4>
            <p className="text-slate-700 text-sm bg-white p-3 rounded-lg border border-slate-100 italic">
              💡 {correction.ruleTip}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CorrectionCard;
