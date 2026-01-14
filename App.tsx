
import React, { useState, useRef } from 'react';
import { AnalysisResult, Exercise } from './types';
import { performOCR, analyzeText, generateExercises } from './services/geminiService';
import CorrectionCard from './components/CorrectionCard';
import ExerciseCard from './components/ExerciseCard';
import DocumentationView from './components/DocumentationView';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'app' | 'docs'>('app');
  const [inputText, setInputText] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [exercises, setExercises] = useState<Exercise[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setInputText(''); // Clear text when image is chosen
      };
      reader.readAsDataURL(file);
    }
  };

  const startAnalysis = async () => {
    setLoading(true);
    try {
      let textToAnalyze = inputText;

      if (imagePreview) {
        setStatus('Handschrift wird gelesen...');
        textToAnalyze = await performOCR(imagePreview);
        setInputText(textToAnalyze);
      }

      if (!textToAnalyze.trim()) {
        alert('Bitte gib einen Text ein oder lade ein Bild hoch.');
        setLoading(false);
        return;
      }

      setStatus('Text wird analysiert (Deep Learning)...');
      const analysisResult = await analyzeText(textToAnalyze);
      setAnalysis(analysisResult);

      setStatus('Passende Übungen werden erstellt...');
      const exercisesResult = await generateExercises(analysisResult);
      setExercises(exercisesResult);

    } catch (error) {
      console.error(error);
      alert('Ein Fehler ist aufgetreten. Bitte versuche es erneut.');
    } finally {
      setLoading(false);
      setStatus('');
    }
  };

  const reset = () => {
    setInputText('');
    setImagePreview(null);
    setAnalysis(null);
    setExercises(null);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 space-y-8">
      {/* Header */}
      <header className="text-center space-y-4">
        <h1 className="text-4xl font-extrabold text-indigo-700 tracking-tight">DeutschMeister</h1>
        
        {/* Navigation Tabs */}
        <div className="inline-flex bg-slate-200/50 p-1 rounded-xl">
          <button 
            onClick={() => setActiveTab('app')}
            className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'app' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Analyse
          </button>
          <button 
            onClick={() => setActiveTab('docs')}
            className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'docs' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Dokumentation
          </button>
        </div>
      </header>

      {activeTab === 'docs' ? (
        <DocumentationView />
      ) : (
        <>
          {!analysis ? (
            <section className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 space-y-6">
              <div className="space-y-4">
                <label className="block text-sm font-semibold text-slate-700">Text eingeben oder Foto hochladen</label>
                <textarea
                  className="w-full h-40 p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none transition-all outline-none"
                  placeholder="Schreibe hier deinen deutschen Text..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  disabled={loading}
                />
              </div>

              <div className="flex flex-col md:flex-row gap-4 items-center">
                <div className="flex-1 w-full">
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl border-2 border-dashed border-slate-300 hover:border-indigo-400 hover:text-indigo-600 transition-colors text-slate-500"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                    {imagePreview ? 'Bild ändern' : 'Handschrift hochladen'}
                  </button>
                </div>

                <button
                  onClick={startAnalysis}
                  disabled={loading || (!inputText && !imagePreview)}
                  className="w-full md:w-auto px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-lg shadow-indigo-200 disabled:opacity-50 disabled:shadow-none transition-all flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Wird verarbeitet...
                    </span>
                  ) : 'Analyse starten'}
                </button>
              </div>

              {imagePreview && (
                <div className="relative w-full max-h-48 overflow-hidden rounded-lg border border-slate-200">
                   <img src={imagePreview} alt="Preview" className="w-full h-full object-cover opacity-50" />
                   <div className="absolute inset-0 flex items-center justify-center">
                     <span className="bg-white/80 px-3 py-1 rounded-full text-xs font-bold text-slate-800">Bild für Scan bereit</span>
                   </div>
                   <button onClick={() => setImagePreview(null)} className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600">
                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                   </button>
                </div>
              )}

              {loading && (
                <div className="text-center text-indigo-600 font-medium animate-pulse">
                  {status}
                </div>
              )}
            </section>
          ) : (
            <div className="space-y-12 animate-fadeIn">
              {/* Analysis Results */}
              <section className="space-y-6">
                 <div className="flex justify-between items-end">
                   <h2 className="text-2xl font-bold text-slate-800">Korrektur-Ergebnis</h2>
                   <button onClick={reset} className="text-indigo-600 font-semibold hover:underline">Neuer Text</button>
                 </div>
                 
                 <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm space-y-4">
                   <h3 className="font-semibold text-slate-700">Korrigierter Text:</h3>
                   <p className="text-lg text-slate-800 leading-relaxed italic border-l-4 border-indigo-200 pl-4 py-1">
                     {analysis.fullCorrectedText}
                   </p>
                   <div className="pt-4 border-t border-slate-50">
                     <p className="text-slate-600 italic">"{analysis.generalFeedback}"</p>
                   </div>
                 </div>

                 <div className="grid gap-4">
                   {analysis.corrections.map((corr, idx) => (
                     <CorrectionCard key={idx} correction={corr} />
                   ))}
                 </div>
              </section>

              {/* Exercises */}
              {exercises && (
                <section className="space-y-6">
                  <h2 className="text-2xl font-bold text-slate-800">Deine persönlichen Übungen</h2>
                  <div className="grid gap-6 md:grid-cols-1">
                    {exercises.map((ex, idx) => (
                      <ExerciseCard key={idx} exercise={ex} index={idx + 1} />
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}
        </>
      )}

      <footer className="text-center pt-8 pb-4 text-slate-400 text-sm flex flex-col items-center gap-3">
        <p>&copy; {new Date().getFullYear()} DeutschMeister • Powered by Gemini 3 Intelligence • Made by LDS</p>
        <a 
          href="https://github.com/luwey-silva" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="inline-flex items-center gap-2 hover:text-indigo-600 transition-colors opacity-80 hover:opacity-100"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"></path>
          </svg>
          <span>View on GitHub</span>
        </a>
      </footer>
    </div>
  );
};

export default App;
