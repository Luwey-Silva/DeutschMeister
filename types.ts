
export interface Correction {
  original: string;
  corrected: string;
  errorType: 'Grammatik' | 'Rechtschreibung' | 'Stil' | 'Zeichensetzung';
  explanation: string;
  ruleTip: string;
}

export interface AnalysisResult {
  fullCorrectedText: string;
  corrections: Correction[];
  generalFeedback: string;
}

export interface Exercise {
  instruction: string;
  task: string;
  hint: string;
  solution: string;
}

export interface AppState {
  inputText: string;
  imagePreview: string | null;
  analysis: AnalysisResult | null;
  exercises: Exercise[] | null;
  isLoading: boolean;
  statusMessage: string;
}
