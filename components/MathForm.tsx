
import React, { useState, useRef, useEffect } from 'react';

interface MathFormProps {
  onSubmit: (className: string, question: string) => void;
  onClear: () => void;
  isLoading: boolean;
}

const MathForm: React.FC<MathFormProps> = ({ onSubmit, onClear, isLoading }) => {
  const [className, setClassName] = useState('10');
  const [question, setQuestion] = useState('');
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Initialize Web Speech API
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setQuestion(prev => prev ? `${prev} ${transcript}` : transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert("Speech recognition is not supported in your browser.");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const handleClear = () => {
    setQuestion('');
    onClear();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (question.trim()) {
      onSubmit(className, question);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <form onSubmit={handleSubmit} className="p-6">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-shrink-0">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Select Class</label>
            <div className="flex gap-2">
              {['6', '7', '8', '9', '10'].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setClassName(c)}
                  className={`w-10 h-10 rounded-lg font-bold transition-all ${
                    className === c 
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-200' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex-grow">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Math Question</label>
            <div className="relative">
              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="E.g., Solve for x: 2x + 5 = 15 or 'Find the area of a circle with radius 7cm'..."
                className="w-full p-4 pr-12 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none min-h-[120px] transition-all"
                required
              />
              <button
                type="button"
                onClick={toggleListening}
                className={`absolute right-3 top-3 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                  isListening 
                  ? 'bg-red-100 text-red-600 animate-pulse' 
                  : 'bg-white text-slate-400 hover:text-blue-600 shadow-sm border border-slate-100'
                }`}
                title={isListening ? "Stop Listening" : "Speak your question"}
              >
                <i className={`fas ${isListening ? 'fa-microphone' : 'fa-microphone-lines'}`}></i>
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="submit"
            disabled={isLoading || !question.trim()}
            className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white py-3.5 px-6 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-100"
          >
            {isLoading ? (
              <>
                <i className="fas fa-spinner fa-spin"></i>
                Thinking...
              </>
            ) : (
              <>
                <i className="fas fa-wand-magic-sparkles"></i>
                Explain Solution
              </>
            )}
          </button>
          
          <button
            type="button"
            onClick={handleClear}
            disabled={isLoading}
            className="px-6 py-3.5 text-slate-600 font-bold hover:bg-slate-100 rounded-xl border border-slate-200 transition-all flex items-center justify-center gap-2"
          >
            <i className="fas fa-trash-can"></i>
            Clear
          </button>
        </div>
      </form>
    </div>
  );
};

export default MathForm;
