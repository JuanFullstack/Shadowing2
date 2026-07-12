import { Link, useLocation } from 'react-router-dom';
import { Video, Brain, Gamepad2, BarChart2, Star, FileText } from 'lucide-react';
import { cn } from '../lib/utils';

const navItems = [
  { path: '/', label: 'Preproduction', icon: Video },
  { path: '/spaced-repetition', label: 'Spaced Repetition', icon: Brain },
  { path: '/game', label: 'Game', icon: Gamepad2 },
  { path: '/statistics', label: 'Statistics', icon: BarChart2 },
  { path: '/favorites', label: 'Favorites', icon: Star },
  { path: '/notes', label: 'Notes', icon: FileText },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <nav className="bg-surface border-r border-outline-variant h-screen w-64 fixed left-0 top-0 flex flex-col py-8 px-4 z-50 overflow-y-auto custom-scrollbar">
      <div className="flex items-center gap-3 mb-8 px-4">
        <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary font-headline-md flex items-center justify-center font-bold">
          L
        </div>
        <div>
          <h1 className="font-headline-lg text-xl leading-tight font-bold text-primary">Linguist Pro</h1>
          <p className="font-label-caps text-label-caps text-on-surface-variant uppercase">Academic Level</p>
        </div>
      </div>
      
      <ul className="flex flex-col gap-2 w-full mt-4 flex-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || (location.pathname.startsWith('/study') && item.path === '/');
          const Icon = item.icon;
          
          return (
            <li key={item.path}>
              <Link
                to={item.path}
                className={cn(
                  "flex items-center gap-4 px-4 py-3 rounded-lg transition-colors duration-200 w-full text-left group",
                  isActive 
                    ? "text-secondary font-bold border-r-4 border-secondary bg-surface-container-low" 
                    : "text-on-surface-variant hover:text-primary hover:bg-surface-container-low"
                )}
              >
                <Icon className={cn("w-5 h-5", isActive ? "fill-secondary/20" : "")} />
                <span className={cn("font-label-caps text-label-caps uppercase tracking-wider", isActive && "font-bold")}>
                  {item.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      
      <div className="mt-auto px-4 pt-6 border-t border-outline-variant">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary-fixed-dim overflow-hidden">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPOauE3sPLkgR4sCEkv2yPq2i0FZld_MohUP5zoJvK1ssnun9U9KFojYweRsmCK46fZK9d83kYQHGU7Mqdvd0LPN48f3bIBdvRHRQFIRbZIHNK_BVoFrLPNYa-t5384tsK6132w35t1dxR2Ct9-233fw9RXofcqsgIc9pjWyBE1NC0DAZU4KvGdTWplUPwfFOoph28XRCx_THBkseydc5PrEgRVM7JaUW4PGRibZPhg-jIqDmkcd0Oq9Hz3zyR7e3WQMG-NhvDpE4" alt="Alex Rivera" className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="text-on-surface font-semibold text-sm">Alex Rivera</p>
            <p className="text-on-surface-variant text-xs">Premium User</p>
          </div>
        </div>
      </div>
    </nav>
  );
}
