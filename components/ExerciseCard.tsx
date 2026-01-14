
import React, { useState } from 'react';
import { Exercise } from '../types';

interface ExerciseCardProps {
  exercise: Exercise;
  index: number;
}

const ExerciseCard: React.FC<ExerciseCardProps> = ({ exercise, index }) => {
  const [showSolution, setShowSolution] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm">
          {index}
        </div>
        <h3 className="font-bold text-slate-800">{exercise.instruction}</h3>
      </div>

      <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
        <p className="text-slate-800 font-medium whitespace-pre-wrap">{exercise.task}</p>
      </div>

      <div className="space-y-3">
        <textarea
          className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none outline-none text-sm"
          placeholder="Schreibe deine Lösung hier..."
          rows={2}
          value={userAnswer}
          onChange={(e) => setUserAnswer(e.target.value)}
        />
        
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs text-slate-400 italic">
            Tipp: {exercise.hint}
          </p>
          <button 
            onClick={() => setShowSolution(!showSolution)}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${showSolution ? 'bg-slate-100 text-slate-600' : 'bg-green-600 text-white shadow-md'}`}
          >
            {showSolution ? 'Lösung verstecken' : 'Lösung prüfen'}
          </button>
        </div>
      </div>

      {showSolution && (
        <div className="bg-green-50 p-4 rounded-xl border border-green-100 animate-slideIn">
          <h4 className="text-xs font-bold text-green-700 uppercase mb-1">Musterlösung</h4>
          <p className="text-green-800 font-bold">{exercise.solution}</p>
          {userAnswer.trim().toLowerCase() === exercise.solution.trim().toLowerCase() && (
            <p className="text-xs text-green-600 mt-2 font-semibold">✨ Perfekt! Das ist richtig.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default ExerciseCard;
