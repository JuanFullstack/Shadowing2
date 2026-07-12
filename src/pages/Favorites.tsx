import { Star, Clock, Play, Copy, Edit3, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Favorites() {
  return (
    <div className="p-4 md:p-margin-desktop max-w-max-content-width mx-auto">
      <div className="mb-8">
        <h2 className="font-display-lg text-display-lg text-primary">Favorites</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant mt-2">Your most important phrases and words.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Favorite Card 1 */}
        <div className="bg-surface-container-lowest border-2 border-pending-amber/20 rounded-xl p-6 shadow-sm flex flex-col group hover:border-pending-amber/50 transition-all duration-300 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-pending-amber/10 rounded-bl-full -mr-4 -mt-4 z-0"></div>
          
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2">
                <div className="inline-block bg-primary/10 text-primary px-2 py-0.5 rounded text-xs font-bold border border-primary/20 uppercase tracking-wider">Phrase</div>
              </div>
              <button className="text-pending-amber transition-colors">
                <Star className="w-6 h-6 fill-pending-amber drop-shadow-sm" />
              </button>
            </div>
            
            <div className="mb-6 flex-1">
              <h3 className="font-headline-lg text-[28px] font-bold text-primary mb-2 leading-tight">The integrity of the structural framework is heavily dependent on the strength of the materials utilized.</h3>
            </div>
            
            <div className="bg-surface-container-low p-4 rounded-lg mb-6 border border-outline-variant/50">
              <p className="text-sm font-bold text-on-surface-variant uppercase tracking-wider mb-2 font-label-caps">My Notes</p>
              <p className="text-on-surface text-sm">Use "integrity" here specifically for structural soundness. In Spanish: "integridad estructural". Very common in civil engineering contexts.</p>
            </div>
            
            <div className="flex items-center justify-between pt-4 border-t border-surface-variant">
              <div className="flex items-center gap-3">
                <Link to="/study" className="flex items-center gap-2 group-hover:bg-surface-container-high p-1.5 pr-3 rounded-lg transition-colors border border-transparent group-hover:border-outline-variant">
                  <div className="w-10 h-6 bg-black rounded overflow-hidden relative shadow-sm">
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRGUL_ACFLfbdeJ3-mvN51VScGJ7DeM4v5_AYcxhaw73-0PBAPYhT8X_o3xNCARC9g6AmPqK8B8YD4iAGFMb013g0ag7DFT4bdVf2lW9zYPC_NR0xIkZe-q2_hxZ_OmJUHqx-as629nCL2OdmkCKxR9FcdfmToONTlI-hOXlK2a2Dn9L9Wf71m17SqtL9n4jvUJIR7IfpXp7oAEXiMOPsWtbXF2wixjM3WmjqRXuyI083AnzuS2lnTtP6noPdm4YaRHFKL-dTZ9dM" className="w-full h-full object-cover opacity-70" alt="Video context" />
                    <Play className="absolute inset-0 m-auto text-white w-3 h-3 fill-white" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label-caps text-[10px] text-primary font-bold line-clamp-1 w-32">Architecture and Urban Design</span>
                    <span className="font-mono-stats text-[10px] text-on-surface-variant flex items-center gap-1">
                      <Clock className="w-3 h-3" /> 00:15 - 00:17
                    </span>
                  </div>
                </Link>
              </div>
              
              <div className="flex gap-2">
                <button className="p-2 rounded hover:bg-surface-container-low text-on-surface-variant transition-colors" title="Edit Note">
                  <Edit3 className="w-5 h-5" />
                </button>
                <button className="p-2 rounded hover:bg-surface-container-low text-on-surface-variant transition-colors" title="Copy Phrase">
                  <Copy className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
