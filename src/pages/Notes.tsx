import { Clock, Play, Edit3, MessageSquare, Save, X, BookOpen } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

export function Notes() {
  const [editingId, setEditingId] = useState<number | null>(null);

  const [notesData, setNotesData] = useState([
    {
      id: 1,
      phrase: "The integrity of the structural framework is heavily dependent on the strength of the materials utilized.",
      translation: "La integridad del marco estructural depende en gran medida de la resistencia de los materiales utilizados.",
      videoTitle: "Architecture and Urban Design",
      time: "00:15 - 00:17",
      notes: "Use 'integrity' here specifically for structural soundness. In Spanish: 'integridad estructural'. Very common in civil engineering contexts.",
      grammar: "Passive voice: 'is heavily dependent on'. Followed by noun phrase.",
      examples: "- The integrity of the bridge was compromised.\n- We must maintain data integrity.",
    }
  ]);

  return (
    <div className="p-4 md:p-margin-desktop max-w-max-content-width mx-auto">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h2 className="font-display-lg text-display-lg text-primary">Notes</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mt-2">Manage your personal observations and custom translations.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {notesData.map(item => (
          <div key={item.id} className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm flex flex-col md:flex-row gap-8 group hover:shadow-md transition-all duration-300">
            
            {/* Left: Context */}
            <div className="shrink-0 w-full md:w-64 flex flex-col gap-4">
              <div>
                <h4 className="font-label-caps text-xs text-on-surface-variant mb-2">Original Phrase</h4>
                <p className="font-bold text-primary text-lg leading-tight">{item.phrase}</p>
              </div>
              <div className="h-px bg-outline-variant/50 w-full"></div>
              <Link to="/study" className="group/link flex items-center gap-3 p-2 -ml-2 rounded-lg hover:bg-surface-container-low transition-colors">
                <div className="w-16 h-10 bg-black rounded overflow-hidden relative shadow-sm shrink-0">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRGUL_ACFLfbdeJ3-mvN51VScGJ7DeM4v5_AYcxhaw73-0PBAPYhT8X_o3xNCARC9g6AmPqK8B8YD4iAGFMb013g0ag7DFT4bdVf2lW9zYPC_NR0xIkZe-q2_hxZ_OmJUHqx-as629nCL2OdmkCKxR9FcdfmToONTlI-hOXlK2a2Dn9L9Wf71m17SqtL9n4jvUJIR7IfpXp7oAEXiMOPsWtbXF2wixjM3WmjqRXuyI083AnzuS2lnTtP6noPdm4YaRHFKL-dTZ9dM" className="w-full h-full object-cover opacity-70 group-hover/link:opacity-90 transition-opacity" alt="Video context" />
                  <Play className="absolute inset-0 m-auto text-white w-4 h-4 fill-white" />
                </div>
                <div className="flex flex-col">
                  <span className="font-label-caps text-[10px] text-primary font-bold line-clamp-1">{item.videoTitle}</span>
                  <span className="font-mono-stats text-[10px] text-on-surface-variant flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {item.time}
                  </span>
                </div>
              </Link>
            </div>

            {/* Right: Notes Editor */}
            <div className="flex-1 flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2 text-secondary font-label-caps text-sm">
                  <BookOpen className="w-4 h-4" /> Personal Notes
                </div>
                {editingId !== item.id ? (
                  <button 
                    onClick={() => setEditingId(item.id)}
                    className="flex items-center gap-2 px-3 py-1.5 bg-surface text-primary border border-outline-variant rounded hover:bg-surface-container-high transition-colors font-label-caps text-xs shadow-sm"
                  >
                    <Edit3 className="w-3.5 h-3.5" /> Edit
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setEditingId(null)}
                      className="flex items-center gap-2 px-3 py-1.5 bg-surface text-on-surface-variant border border-outline-variant rounded hover:bg-surface-container-high transition-colors font-label-caps text-xs"
                    >
                      <X className="w-3.5 h-3.5" /> Cancel
                    </button>
                    <button 
                      onClick={() => setEditingId(null)}
                      className="flex items-center gap-2 px-3 py-1.5 bg-secondary text-white rounded hover:bg-secondary/90 transition-colors font-label-caps text-xs shadow-sm"
                    >
                      <Save className="w-3.5 h-3.5" /> Save
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1 block">Custom Translation</label>
                  {editingId === item.id ? (
                    <textarea className="w-full text-sm italic text-on-surface-variant bg-white border border-outline-variant rounded p-3 focus:ring-1 focus:ring-secondary focus:border-secondary outline-none resize-y min-h-[60px]" defaultValue={item.translation} />
                  ) : (
                    <p className="text-sm italic text-on-surface-variant bg-surface-container-low p-3 rounded border border-transparent">{item.translation}</p>
                  )}
                </div>

                <div>
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1 block">Observations / Explanation</label>
                  {editingId === item.id ? (
                    <textarea className="w-full text-sm text-on-surface bg-white border border-outline-variant rounded p-3 focus:ring-1 focus:ring-secondary focus:border-secondary outline-none resize-y min-h-[80px]" defaultValue={item.notes} />
                  ) : (
                    <p className="text-sm text-on-surface bg-surface-container-low p-3 rounded border border-transparent whitespace-pre-wrap">{item.notes}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1 block">Grammar Rule</label>
                    {editingId === item.id ? (
                      <textarea className="w-full text-sm text-on-surface bg-white border border-outline-variant rounded p-3 focus:ring-1 focus:ring-secondary focus:border-secondary outline-none resize-y min-h-[80px]" defaultValue={item.grammar} />
                    ) : (
                      <p className="text-sm text-on-surface bg-surface-container-low p-3 rounded border border-transparent whitespace-pre-wrap">{item.grammar}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1 block">Custom Examples</label>
                    {editingId === item.id ? (
                      <textarea className="w-full text-sm text-on-surface bg-white border border-outline-variant rounded p-3 focus:ring-1 focus:ring-secondary focus:border-secondary outline-none resize-y min-h-[80px]" defaultValue={item.examples} />
                    ) : (
                      <p className="text-sm text-on-surface bg-surface-container-low p-3 rounded border border-transparent whitespace-pre-wrap font-mono text-[13px]">{item.examples}</p>
                    )}
                  </div>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
