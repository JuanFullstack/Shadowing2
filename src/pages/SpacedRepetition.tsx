import { Clock, Star, Play, Edit3, Copy, CheckCircle2, Filter, Search, PlusCircle, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export function SpacedRepetition() {
  return (
    <div className="p-4 md:p-margin-desktop max-w-max-content-width mx-auto">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h2 className="font-display-lg text-display-lg text-primary">Spaced Repetition</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mt-2">14 items due for review today.</p>
        </div>
        <div className="flex flex-col gap-3 w-full sm:w-auto">
          <div className="flex bg-surface-container-low rounded-lg p-1 border border-outline-variant shadow-sm w-fit self-end">
            <button className="px-4 py-1.5 text-sm font-label-caps uppercase rounded text-on-surface bg-surface shadow-sm ring-1 ring-black/5">Pending</button>
            <button className="px-4 py-1.5 text-sm font-label-caps uppercase rounded text-on-surface-variant hover:text-on-surface">Learned</button>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative w-48">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
              <input type="text" placeholder="Search phrases..." className="w-full pl-9 pr-3 py-2 rounded-lg bg-surface border border-outline-variant text-sm focus:ring-1 focus:ring-secondary focus:border-secondary outline-none" />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-surface text-on-surface border border-outline-variant rounded-lg hover:bg-surface-container-low transition-colors font-label-caps uppercase tracking-wide text-sm shadow-sm active:translate-y-px">
              <Filter className="w-4 h-4" />
              Filter
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-secondary text-on-secondary rounded-lg hover:bg-secondary-container transition-colors font-label-caps uppercase tracking-wide text-sm shadow-sm active:translate-y-px">
              <Copy className="w-4 h-4" />
              Copy All
            </button>
          </div>
        </div>
      </div>

      {/* List Layout for SRS Cards to accommodate all data points */}
      <div className="flex flex-col gap-4">
        
        {/* Card 1 */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm flex flex-col md:flex-row gap-6 group hover:shadow-md transition-all duration-300">
          
          {/* Left: Video Context */}
          <div className="shrink-0 w-full md:w-48 flex flex-col gap-2">
            <Link to="/study" className="w-full aspect-video bg-black rounded-lg overflow-hidden relative cursor-pointer group-hover:ring-2 ring-secondary transition-all shadow-sm">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRGUL_ACFLfbdeJ3-mvN51VScGJ7DeM4v5_AYcxhaw73-0PBAPYhT8X_o3xNCARC9g6AmPqK8B8YD4iAGFMb013g0ag7DFT4bdVf2lW9zYPC_NR0xIkZe-q2_hxZ_OmJUHqx-as629nCL2OdmkCKxR9FcdfmToONTlI-hOXlK2a2Dn9L9Wf71m17SqtL9n4jvUJIR7IfpXp7oAEXiMOPsWtbXF2wixjM3WmjqRXuyI083AnzuS2lnTtP6noPdm4YaRHFKL-dTZ9dM" className="w-full h-full object-cover opacity-70" alt="Video context" />
              <div className="absolute inset-0 m-auto w-10 h-10 bg-black/50 rounded-full flex items-center justify-center border border-white/30 backdrop-blur-sm group-hover:scale-110 transition-transform">
                <Play className="text-white w-4 h-4 fill-white ml-0.5" />
              </div>
            </Link>
            <div className="flex flex-col gap-1">
              <span className="text-xs font-bold text-primary line-clamp-1" title="Architecture and Urban Design">Architecture and Urban Design</span>
              <span className="font-mono-stats text-xs text-on-surface-variant flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> 00:15.200 - 00:17.850
              </span>
            </div>
          </div>

          {/* Center: Content */}
          <div className="flex-1 flex flex-col justify-center">
            <div className="mb-2 flex items-center gap-2">
              <span className="px-2 py-1 bg-tertiary-fixed text-on-tertiary-fixed rounded font-label-caps text-[10px] uppercase tracking-wider font-bold">Due Today</span>
              <div className="inline-block bg-interactive-teal/10 text-interactive-teal px-2 py-0.5 rounded text-xs font-bold border border-interactive-teal/20">Word: integrity</div>
            </div>
            
            <h3 className="font-headline-lg text-2xl font-bold text-primary mb-2 leading-tight">The <span className="text-interactive-teal underline decoration-2 underline-offset-4">integrity</span> of the structural framework is heavily dependent on the strength of the materials utilized.</h3>
            
            <p className="font-body-md text-on-surface-variant italic mb-4">La integridad del marco estructural depende en gran medida de la resistencia de los materiales utilizados.</p>
          </div>

          {/* Right: Actions */}
          <div className="shrink-0 flex flex-row md:flex-col items-center md:items-end justify-between md:justify-start gap-2 border-t md:border-t-0 md:border-l border-surface-variant pt-4 md:pt-0 md:pl-6">
            <div className="flex gap-1 md:w-full md:justify-end">
              <button className="p-2 rounded-lg hover:bg-surface-container-low text-pending-amber transition-colors bg-pending-amber/10" title="Remove from Favorites">
                <Star className="w-5 h-5 fill-pending-amber" />
              </button>
              <button className="p-2 rounded-lg hover:bg-surface-container-low text-on-surface-variant transition-colors" title="Copy Phrase">
                <Copy className="w-5 h-5" />
              </button>
              <button className="p-2 rounded-lg hover:bg-surface-container-low text-on-surface-variant transition-colors" title="Add Note">
                <Edit3 className="w-5 h-5" />
              </button>
            </div>
            <div className="flex gap-2 mt-auto w-full md:w-auto">
              <button className="flex-1 md:flex-none px-4 py-2 bg-surface text-on-surface-variant border border-outline-variant rounded-lg hover:bg-surface-container-high transition-colors font-label-caps text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2">
                <PlusCircle className="w-4 h-4" /> Pending
              </button>
              <button className="flex-1 md:flex-none px-4 py-2 bg-success-sage text-white rounded-lg hover:brightness-110 transition-colors font-label-caps text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm shadow-success-sage/30">
                <Check className="w-4 h-4" /> Learned
              </button>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm flex flex-col md:flex-row gap-6 group hover:shadow-md transition-all duration-300">
          
          {/* Left: Video Context */}
          <div className="shrink-0 w-full md:w-48 flex flex-col gap-2">
            <Link to="/study" className="w-full aspect-video bg-black rounded-lg overflow-hidden relative cursor-pointer group-hover:ring-2 ring-secondary transition-all shadow-sm">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1TEBCerd05eQJUZhTM5eDrHcD6ooZk2AocbwwF0C1J8nsJdqFcKr5wH9gc38Jq2hggs_jpQEELTkaeh146OgJSgpaytZqCZwk-fkwe1HhMRyqYWx9VRHB4gzug0zmIoGIBjQVPUe7P7yuIVbZ54J4EB2bJ7AnoUZbkblQ7pM9q-iR-BDIg4xiUjaPeUsEPAqPpxQjUFZeU8mUgjI032nCqp_mMrQpR6UwTPqKYueInhwgFYqX9pBj4aRVKXAXsGJtQp6NVnT7z3Y" className="w-full h-full object-cover opacity-70" alt="Video context" />
              <div className="absolute inset-0 m-auto w-10 h-10 bg-black/50 rounded-full flex items-center justify-center border border-white/30 backdrop-blur-sm group-hover:scale-110 transition-transform">
                <Play className="text-white w-4 h-4 fill-white ml-0.5" />
              </div>
            </Link>
            <div className="flex flex-col gap-1">
              <span className="text-xs font-bold text-primary line-clamp-1" title="Advanced Scientific Method">Advanced Scientific Method</span>
              <span className="font-mono-stats text-xs text-on-surface-variant flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> 14:02.100 - 14:10.500
              </span>
            </div>
          </div>

          {/* Center: Content */}
          <div className="flex-1 flex flex-col justify-center">
            <div className="mb-2 flex items-center gap-2">
              <span className="px-2 py-1 bg-surface-container-high text-on-surface-variant rounded font-label-caps text-[10px] uppercase tracking-wider font-bold">Review in 3 days</span>
              <div className="inline-block bg-primary/10 text-primary px-2 py-0.5 rounded text-xs font-bold border border-primary/20">Phrase</div>
            </div>
            
            <h3 className="font-headline-lg text-2xl font-bold text-primary mb-2 leading-tight">It is imperative to understand the context before drawing conclusions.</h3>
            
            <p className="font-body-md text-on-surface-variant italic mb-4">Es imperativo entender el contexto antes de sacar conclusiones.</p>
          </div>

          {/* Right: Actions */}
          <div className="shrink-0 flex flex-row md:flex-col items-center md:items-end justify-between md:justify-start gap-2 border-t md:border-t-0 md:border-l border-surface-variant pt-4 md:pt-0 md:pl-6">
            <div className="flex gap-1 md:w-full md:justify-end">
              <button className="p-2 rounded-lg hover:bg-surface-container-low text-on-surface-variant transition-colors" title="Add to Favorites">
                <Star className="w-5 h-5" />
              </button>
              <button className="p-2 rounded-lg hover:bg-surface-container-low text-on-surface-variant transition-colors" title="Copy Phrase">
                <Copy className="w-5 h-5" />
              </button>
              <button className="p-2 rounded-lg hover:bg-surface-container-low text-on-surface-variant transition-colors" title="Add Note">
                <Edit3 className="w-5 h-5" />
              </button>
            </div>
            <div className="flex gap-2 mt-auto w-full md:w-auto">
              <div className="flex-1 md:flex-none px-4 py-2 bg-surface-container-low text-on-surface-variant rounded-lg font-label-caps text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-success-sage" /> Learned
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
