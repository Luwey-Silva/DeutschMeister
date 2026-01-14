
import React from 'react';

const DocumentationView: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-100 space-y-10 animate-fadeIn">
      <section className="space-y-4">
        <h2 className="text-3xl font-extrabold text-indigo-700">Wie DeutschMeister funktioniert</h2>
        <p className="text-slate-600 leading-relaxed">
          DeutschMeister nutzt modernste künstliche Intelligenz (Google Gemini), um nicht nur Fehler zu finden, sondern den Lernprozess individuell zu begleiten. Hier ist der technische Prozess hinter der App:
        </p>
      </section>

      <div className="grid gap-8">
        {/* Phase 1 */}
        <div className="flex gap-6">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold text-xl ring-4 ring-indigo-50">1</div>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-slate-800">Texterfassung & OCR</h3>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              Wenn du ein Foto deiner Handschrift hochlädst, wird das Bild an das Modell <strong>gemini-3-flash-preview</strong> gesendet. Dieses Modell ist auf Bildverarbeitung spezialisiert. Es extrahiert die Schriftzeichen und wandelt sie in digitalen Text um, wobei es auch schwierige Handschriften erkennt.
            </p>
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 mt-2">
              <code className="text-xs text-indigo-600">Modus: Vision-Processing • Modell: Gemini 3 Flash</code>
            </div>
          </div>
        </div>

        {/* Phase 2 */}
        <div className="flex gap-6">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-bold text-xl ring-4 ring-purple-50">2</div>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-slate-800">Deep-Thinking Sprachanalyse</h3>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              Der extrahierte Text wird an das leistungsstärkste Modell, <strong>gemini-3-pro-preview</strong>, übergeben. Hier nutzen wir das sogenannte <em>Thinking Budget</em>. Das Modell "überlegt" aktiv, bevor es antwortet. Es prüft nicht nur Wörter, sondern versteht den Kontext, den Satzbau und stilistische Feinheiten.
            </p>
            <ul className="list-disc list-inside text-sm text-slate-500 space-y-1 ml-2">
              <li>Prüfung der deutschen Grammatikregeln (Fälle, Konjugation)</li>
              <li>Rechtschreibprüfung nach Duden-Standard</li>
              <li>Stilistische Verbesserungsvorschläge</li>
            </ul>
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 mt-2">
              <code className="text-xs text-purple-600">Modus: Reasoning (Thinking Budget: 32k) • Modell: Gemini 3 Pro</code>
            </div>
          </div>
        </div>

        {/* Phase 3 */}
        <div className="flex gap-6">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold text-xl ring-4 ring-green-50">3</div>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-slate-800">Didaktische Übungsgenerierung</h3>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              Basierend auf den gefundenen Fehlern generiert die KI in Echtzeit personalisierte Übungen. Wenn du zum Beispiel oft Probleme mit dem "Dativ" hast, erkennt das System dieses Muster und erstellt gezielte Lückentexte genau zu diesem Thema.
            </p>
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 mt-2">
              <code className="text-xs text-green-600">Modus: Creative Education Context • Modell: Gemini 3 Flash</code>
            </div>
          </div>
        </div>
      </div>

      <section className="pt-6 border-t border-slate-100 space-y-4">
        <h3 className="text-xl font-bold text-slate-800">Technologie-Stack</h3>
        <div className="flex flex-wrap gap-2">
          {['React 19', 'TypeScript', 'Tailwind CSS', 'Google Gemini API', 'Gemini Live SDK'].map(tech => (
            <span key={tech} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-md text-xs font-semibold">
              {tech}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
};

export default DocumentationView;
