
import React from 'react';
import { MathSolution } from '../types';

interface SolutionDisplayProps {
  solution: MathSolution;
}

const SolutionDisplay: React.FC<SolutionDisplayProps> = ({ solution }) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Concept Card */}
      <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-3">
          <div className="bg-blue-600 text-white p-2 rounded-lg">
            <i className="fas fa-lightbulb"></i>
          </div>
          <h3 className="font-bold text-blue-900 text-lg">The Concept</h3>
        </div>
        <p className="text-blue-800 leading-relaxed">
          {solution.concept}
        </p>
      </div>

      {/* Steps List */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50">
          <h3 className="font-bold text-slate-800 flex items-center gap-2">
            <i className="fas fa-list-check text-blue-600"></i>
            Step-by-Step Solution
          </h3>
        </div>
        <div className="divide-y divide-slate-100">
          {solution.steps.map((step) => (
            <div key={step.stepNumber} className="p-6 hover:bg-slate-50/30 transition-colors">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm">
                  {step.stepNumber}
                </div>
                <div className="flex-grow space-y-3">
                  <p className="text-slate-700 font-medium">{step.description}</p>
                  {step.calculation && (
                    <div className="bg-slate-100 p-4 rounded-xl font-mono text-slate-800 border-l-4 border-blue-500 whitespace-pre-wrap">
                      {step.calculation}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Final Answer */}
        <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-emerald-600 text-white p-2 rounded-lg">
              <i className="fas fa-check-double"></i>
            </div>
            <h3 className="font-bold text-emerald-900">Final Answer</h3>
          </div>
          <p className="text-2xl font-bold text-emerald-700 font-mono">
            {solution.finalAnswer}
          </p>
        </div>

        {/* Exam Tip */}
        <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-amber-600 text-white p-2 rounded-lg">
              <i className="fas fa-shield-halved"></i>
            </div>
            <h3 className="font-bold text-amber-900">Exam Tip</h3>
          </div>
          <p className="text-amber-800 text-sm leading-relaxed italic">
            "{solution.examTip}"
          </p>
        </div>
      </div>

      {solution.additionalNote && (
        <div className="text-center text-slate-400 text-xs py-4">
          <i className="fas fa-info-circle mr-1"></i>
          {solution.additionalNote}
        </div>
      )}
    </div>
  );
};

export default SolutionDisplay;
