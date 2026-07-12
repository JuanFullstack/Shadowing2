import { Search, Settings, HelpCircle, Bell } from 'lucide-react';
import { useLocation } from 'react-router-dom';

export function Header() {
  const location = useLocation();
  
  let title = "Shadowing Studio";
  if (location.pathname === '/') title = "Preproduction";
  else if (location.pathname === '/spaced-repetition') title = "Spaced Repetition";
  else if (location.pathname.startsWith('/study')) title = "Preproduction Studio";
  else if (location.pathname === '/game') title = "Game";
  else if (location.pathname === '/statistics') title = "Statistics";
  else if (location.pathname === '/favorites') title = "Favorites";
  else if (location.pathname === '/notes') title = "Notes";
  
  return (
    <header className="h-16 border-b border-outline-variant bg-surface flex justify-between items-center px-gutter-desktop sticky top-0 z-40 shrink-0">
      <div className="flex items-center gap-4">
        <h2 className="font-headline-md text-headline-md font-semibold text-primary tracking-tight">{title}</h2>
      </div>
      
      <div className="flex flex-1 justify-end items-center gap-6">
        <div className="relative w-64 hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant w-4 h-4" />
          <input 
            type="text" 
            placeholder="Search phrases..." 
            className="w-full bg-surface-container-low border-none rounded-full py-2 pl-10 pr-4 text-sm font-body-md focus:ring-2 focus:ring-secondary focus:outline-none transition-shadow text-on-surface placeholder:text-on-surface-variant"
          />
        </div>
        
        {location.pathname === '/game' && (
          <div className="flex items-center gap-6 bg-surface-container-low px-4 py-1.5 rounded-full border border-outline-variant">
            <div className="flex flex-col items-center justify-center">
              <span className="font-label-caps text-[10px] text-on-surface-variant leading-none">SCORE</span>
              <span className="font-mono-stats text-primary font-bold">1,250</span>
            </div>
            <div className="w-px h-6 bg-outline-variant"></div>
            <div className="flex items-center gap-1 text-pending-amber">
              <span className="font-mono-stats font-bold flex items-center gap-1">🔥 12</span>
            </div>
          </div>
        )}

        <div className="flex items-center gap-2">
          <button className="p-2 text-on-surface-variant hover:text-secondary transition-colors rounded-full hover:bg-surface-container-low active:scale-95">
            <Settings className="w-5 h-5" />
          </button>
          <button className="p-2 text-on-surface-variant hover:text-secondary transition-colors rounded-full hover:bg-surface-container-low active:scale-95">
            <HelpCircle className="w-5 h-5" />
          </button>
          <button className="p-2 text-on-surface-variant hover:text-secondary transition-colors rounded-full hover:bg-surface-container-low active:scale-95 relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-error-rose rounded-full"></span>
          </button>
        </div>
      </div>
    </header>
  );
}
