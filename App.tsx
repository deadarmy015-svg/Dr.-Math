
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import MathForm from './components/MathForm';
import SolutionDisplay from './components/SolutionDisplay';
import HistorySidebar from './components/HistorySidebar';
import { explainMathProblem } from './services/geminiService';
import { MathSolution, HistoryItem, AppStatus, GeminiErrorResponse } from './types';

const App: React.FC = () => {
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [solution, setSolution] = useState<MathSolution | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  // Load history from localStorage on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('math_mitra_history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  // Save history to localStorage
  const saveToHistory = (className: string, question: string, solution: MathSolution) => {
    const newItem: HistoryItem = {
      id: Date.now().toString(),
      timestamp: Date.now(),
      className,
      question,
      solution
    };
    
    const updatedHistory = [newItem, ...history].slice(0, 20); // Keep last 20
    setHistory(updatedHistory);
    localStorage.setItem('math_mitra_history', JSON.stringify(updatedHistory));
  };

  const handleClearHistory = () => {
    if (window.confirm("Are you sure you want to clear all history?")) {
      setHistory([]);
      localStorage.removeItem('math_mitra_history');
    }
  };

  const handleExplain = async (className: string, question: string) => {
    setStatus(AppStatus.LOADING);
    setError(null);
    setSolution(null);

    try {
      const result = await explainMathProblem(className, question);
      setSolution(result);
      setStatus(AppStatus.SUCCESS);
      saveToHistory(className, question, result);
    } catch (err: any) {
      setStatus(AppStatus.ERROR);
      const geminiError = err as GeminiErrorResponse;
      setError(geminiError.message || "An unexpected error occurred. Please try again.");
    }
  };

  const handleClear = () => {
    setSolution(null);
    setError(null);
    setStatus(AppStatus.IDLE);
  };

  const handleSelectHistoryItem = (item: HistoryItem) => {
    setSolution(item.solution);
    setStatus(AppStatus.SUCCESS);
    setIsHistoryOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <Header 
        onToggleHistory={() => setIsHistoryOpen(true)} 
        historyCount={history.length}
      />
      
      <HistorySidebar 
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onSelectItem={handleSelectHistoryItem}
        onClearHistory={handleClearHistory}
      />

      <main className="max-w-4xl mx-auto px-4 pt-10 sm:pt-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mb-4">
            Master Math with <span className="text-blue-600">Maths Mitra</span>
          </h2>
          <p className="text-slate-600 max-w-xl mx-auto text-lg">
            Type or speak your math question below. Our AI tutor will break it down step-by-step for you.
          </p>
        </div>

        <div className="space-y-8">
          <MathForm 
            onSubmit={handleExplain} 
            onClear={handleClear}
            isLoading={status === AppStatus.LOADING} 
          />

          {status === AppStatus.ERROR && (
            <div className="bg-red-50 border border-red-100 rounded-2xl p-6 flex gap-4 items-start animate-in zoom-in-95 duration-200">
              <div className="bg-red-500 text-white p-2 rounded-lg flex-shrink-0">
                <i className="fas fa-triangle-exclamation"></i>
              </div>
              <div>
                <h3 className="font-bold text-red-900 mb-1">Wait, something's not right!</h3>
                <p className="text-red-700 text-sm leading-relaxed">{error}</p>
              </div>
            </div>
          )}

          {status === AppStatus.LOADING && (
            <div className="py-12 flex flex-col items-center justify-center text-center">
              <div className="relative w-24 h-24 mb-6">
                <div className="absolute inset-0 border-4 border-blue-100 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center text-blue-600">
                  <i className="fas fa-brain text-3xl"></i>
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Maths Mitra is thinking...</h3>
              <p className="text-slate-500 max-w-xs mx-auto text-sm italic">
                Analyzing the problem, checking formulas, and calculating the solution.
              </p>
            </div>
          )}

          {solution && status === AppStatus.SUCCESS && (
            <SolutionDisplay solution={solution} />
          )}

          {status === AppStatus.IDLE && !solution && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12">
              <div className="p-6 bg-white rounded-2xl border border-slate-100 text-center">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-check"></i>
                </div>
                <h4 className="font-bold text-slate-800 mb-2">Simple</h4>
                <p className="text-slate-500 text-xs">Explanations in language you understand.</p>
              </div>
              <div className="p-6 bg-white rounded-2xl border border-slate-100 text-center">
                <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-bolt"></i>
                </div>
                <h4 className="font-bold text-slate-800 mb-2">Fast</h4>
                <p className="text-slate-500 text-xs">Instant solutions for Homework & Exams.</p>
              </div>
              <div className="p-6 bg-white rounded-2xl border border-slate-100 text-center">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-user-graduate"></i>
                </div>
                <h4 className="font-bold text-slate-800 mb-2">Expert</h4>
                <p className="text-slate-500 text-xs">Powered by the latest Google Gemini AI.</p>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Floating CTA for Mobile */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 sm:hidden">
        <div className="bg-slate-900/90 backdrop-blur text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 border border-white/10">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
          <span className="text-xs font-bold whitespace-nowrap">AI Tutor Online</span>
        </div>
      </div>
    </div>
  );
};

export default App;
