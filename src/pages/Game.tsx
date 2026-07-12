import { Play, SkipForward, HelpCircle, CheckCircle2, XCircle } from 'lucide-react';
import React, { useState } from 'react';
import { cn } from '../lib/utils';

export function Game() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const currentPhrase = {
    text: "The integrity of the structural framework is heavily dependent on the strength of the materials utilized.",
    missingWords: ["integrity", "framework"],
    template: "The ______ of the structural ______ is heavily dependent on the strength of the materials utilized.",
    translation: "La integridad del marco estructural depende en gran medida de la resistencia de los materiales utilizados."
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userAnswer.trim()) return;
    
    setIsSubmitted(true);
    // Dummy validation logic for UI demonstration
    const isCorrect = userAnswer.toLowerCase().includes("integrity") && userAnswer.toLowerCase().includes("framework");
    if (isCorrect) {
      setScore(s => ({ ...s, correct: s.correct + 1, total: s.total + 1 }));
    } else {
      setScore(s => ({ ...s, total: s.total + 1 }));
    }
  };

  const percentage = score.total > 0 ? Math.round((score.correct / score.total) * 100) : 0;

  return (
    <div className="p-4 md:p-margin-desktop max-w-max-content-width mx-auto flex flex-col h-[calc(100vh-64px)] overflow-hidden">
      <div className="flex justify-between items-center mb-8 shrink-0">
        <div>
          <h2 className="font-display-lg text-display-lg text-primary">Listening Challenge</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mt-2">Fill in the blanks based on what you hear.</p>
        </div>
        
        <div className="flex gap-4">
          <div className="bg-surface-container-low px-4 py-2 rounded-xl flex flex-col items-center shadow-sm border border-outline-variant">
            <span className="font-label-caps text-[10px] uppercase text-on-surface-variant">Score</span>
            <span className="font-mono-stats text-xl font-bold text-primary">{score.correct}/{score.total}</span>
          </div>
          <div className="bg-surface-container-low px-4 py-2 rounded-xl flex flex-col items-center shadow-sm border border-outline-variant">
            <span className="font-label-caps text-[10px] uppercase text-on-surface-variant">Accuracy</span>
            <span className="font-mono-stats text-xl font-bold text-primary">{percentage}%</span>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-8 min-h-0">
        
        {/* Left: Video Area */}
        <div className="flex-1 flex flex-col gap-4">
          <div className="flex-1 bg-black rounded-2xl overflow-hidden relative shadow-lg min-h-[300px]">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRGUL_ACFLfbdeJ3-mvN51VScGJ7DeM4v5_AYcxhaw73-0PBAPYhT8X_o3xNCARC9g6AmPqK8B8YD4iAGFMb013g0ag7DFT4bdVf2lW9zYPC_NR0xIkZe-q2_hxZ_OmJUHqx-as629nCL2OdmkCKxR9FcdfmToONTlI-hOXlK2a2Dn9L9Wf71m17SqtL9n4jvUJIR7IfpXp7oAEXiMOPsWtbXF2wixjM3WmjqRXuyI083AnzuS2lnTtP6noPdm4YaRHFKL-dTZ9dM" className="w-full h-full object-cover opacity-80" alt="Video context" />
            <div className="absolute inset-0 flex items-center justify-center">
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-20 h-20 bg-secondary/90 text-white rounded-full flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-xl backdrop-blur"
              >
                <Play className="w-8 h-8 fill-white ml-1" />
              </button>
            </div>
            {/* Visualizer bars indicating audio is playing (dummy) */}
            {isPlaying && (
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-end gap-1 h-8">
                <div className="w-1.5 bg-white rounded-t animate-[bounce_1s_infinite] h-3"></div>
                <div className="w-1.5 bg-white rounded-t animate-[bounce_1.2s_infinite] h-6"></div>
                <div className="w-1.5 bg-white rounded-t animate-[bounce_0.8s_infinite] h-4"></div>
                <div className="w-1.5 bg-white rounded-t animate-[bounce_1.1s_infinite] h-8"></div>
                <div className="w-1.5 bg-white rounded-t animate-[bounce_0.9s_infinite] h-5"></div>
              </div>
            )}
          </div>
          
          <div className="flex justify-between items-center px-2">
            <span className="font-mono-stats text-sm text-on-surface-variant flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-interactive-teal animate-pulse"></span>
              Subtitles Hidden
            </span>
            <button className="flex items-center gap-2 px-4 py-2 text-sm font-label-caps uppercase tracking-wide text-secondary hover:bg-secondary/10 rounded-lg transition-colors">
              <HelpCircle className="w-4 h-4" /> Hint
            </button>
          </div>
        </div>

        {/* Right: Interaction Area */}
        <div className="w-full lg:w-[450px] shrink-0 flex flex-col gap-6">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-8 shadow-sm flex-1 flex flex-col">
            
            <div className="flex-1 flex flex-col justify-center mb-8">
              <p className="font-headline-lg text-[26px] leading-relaxed text-primary font-medium">
                The <span className="inline-block w-24 h-8 border-b-2 border-outline-variant bg-surface-container-low rounded-t mx-1"></span> of the structural <span className="inline-block w-28 h-8 border-b-2 border-outline-variant bg-surface-container-low rounded-t mx-1"></span> is heavily dependent on the strength of the materials utilized.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="shrink-0 flex flex-col gap-4">
              <div className="space-y-3">
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Type the missing words (comma separated or sentence format)</label>
                <input 
                  type="text" 
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  disabled={isSubmitted}
                  placeholder="integrity, framework"
                  className={cn(
                    "w-full px-4 py-3 rounded-xl border text-lg outline-none transition-all",
                    isSubmitted 
                      ? "bg-surface-container-low text-on-surface-variant border-outline-variant"
                      : "bg-surface border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 shadow-inner"
                  )}
                  autoFocus
                />
              </div>

              {!isSubmitted ? (
                <button type="submit" className="w-full py-4 bg-secondary text-white rounded-xl font-label-caps text-sm uppercase tracking-wider font-bold shadow-md hover:bg-secondary/90 transition-colors active:scale-[0.98]">
                  Submit Answer
                </button>
              ) : (
                <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="p-4 rounded-xl bg-success-sage/10 border border-success-sage/20 flex flex-col gap-3 mb-4">
                    <div className="flex items-center gap-2 text-success-sage font-bold">
                      <CheckCircle2 className="w-5 h-5" /> Correct!
                    </div>
                    <p className="text-sm text-on-surface">The <strong className="text-success-sage">integrity</strong> of the structural <strong className="text-success-sage">framework</strong> is heavily dependent on the strength of the materials utilized.</p>
                  </div>
                  <button 
                    onClick={() => {
                      setIsSubmitted(false);
                      setUserAnswer('');
                      // In a real app, this would load the next phrase
                    }}
                    className="w-full py-4 bg-primary text-white rounded-xl font-label-caps text-sm uppercase tracking-wider font-bold shadow-md hover:bg-primary/90 transition-colors active:scale-[0.98] flex items-center justify-center gap-2"
                  >
                    Next Phrase <SkipForward className="w-4 h-4" />
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
