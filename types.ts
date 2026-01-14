
export interface MathSolution {
  concept: string;
  steps: {
    stepNumber: number;
    description: string;
    calculation?: string;
  }[];
  finalAnswer: string;
  examTip: string;
  additionalNote?: string;
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  className: string;
  question: string;
  solution: MathSolution;
}

export enum AppStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface GeminiErrorResponse {
  message: string;
  type: 'MODERATION' | 'INVALID_INPUT' | 'API_ERROR' | 'NETWORK_ERROR';
}
