import { Clock, Play, BookOpen, Flame, Calendar as CalendarIcon, Video, CheckCircle2, Bookmark } from 'lucide-react';

export function Statistics() {
  const stats = [
    { label: 'Study Hours', value: '14.5', unit: 'hrs', icon: Clock, color: 'text-secondary', bg: 'bg-secondary/10' },
    { label: 'Shadowing Time', value: '8.2', unit: 'hrs', icon: Play, color: 'text-interactive-teal', bg: 'bg-interactive-teal/10' },
    { label: 'Daily Average', value: '45', unit: 'min', icon: CalendarIcon, color: 'text-primary', bg: 'bg-primary/10' },
    { label: 'Current Streak', value: '12', unit: 'days', icon: Flame, color: 'text-pending-amber', bg: 'bg-pending-amber/10' },
  ];

  const contentStats = [
    { label: 'Completed Videos', value: '24', icon: CheckCircle2 },
    { label: 'Imported Videos', value: '48', icon: Video },
    { label: 'Saved Phrases', value: '342', icon: BookOpen },
    { label: 'Saved Words', value: '128', icon: Bookmark },
  ];

  // Dummy activity map data
  const weeks = Array.from({ length: 52 }, () => 
    Array.from({ length: 7 }, () => Math.floor(Math.random() * 5))
  );

  return (
    <div className="p-4 md:p-margin-desktop max-w-max-content-width mx-auto">
      <div className="mb-8">
        <h2 className="font-display-lg text-display-lg text-primary">Statistics</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant mt-2">Track your shadowing progress and consistency.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map(stat => (
          <div key={stat.label} className="bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className={`w-14 h-14 rounded-full ${stat.bg} ${stat.color} flex items-center justify-center shrink-0`}>
              <stat.icon className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-baseline gap-1">
                <span className="font-headline-lg font-bold text-[32px] text-primary">{stat.value}</span>
                <span className="font-label-caps text-xs text-on-surface-variant uppercase tracking-wider">{stat.unit}</span>
              </div>
              <span className="font-body-md text-on-surface-variant block">{stat.label}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Activity Calendar */}
        <div className="lg:col-span-2 bg-surface-container-lowest border border-outline-variant p-8 rounded-2xl shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-headline-md font-bold text-primary">Activity Calendar</h3>
            <select className="bg-surface border border-outline-variant rounded-lg px-3 py-1.5 text-sm font-medium text-on-surface outline-none">
              <option>2026</option>
              <option>2025</option>
            </select>
          </div>
          
          <div className="overflow-x-auto pb-4 custom-scrollbar">
            <div className="flex gap-1 min-w-max">
              {weeks.map((week, i) => (
                <div key={i} className="flex flex-col gap-1">
                  {week.map((day, j) => (
                    <div 
                      key={j} 
                      className={`w-3.5 h-3.5 rounded-sm ${
                        day === 0 ? 'bg-surface-variant' :
                        day === 1 ? 'bg-interactive-teal/30' :
                        day === 2 ? 'bg-interactive-teal/50' :
                        day === 3 ? 'bg-interactive-teal/70' :
                        'bg-interactive-teal'
                      }`}
                      title={`${day} sessions`}
                    ></div>
                  ))}
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex justify-end items-center gap-2 mt-4 text-xs font-mono-stats text-on-surface-variant">
            <span>Less</span>
            <div className="flex gap-1">
              <div className="w-3 h-3 rounded-sm bg-surface-variant"></div>
              <div className="w-3 h-3 rounded-sm bg-interactive-teal/30"></div>
              <div className="w-3 h-3 rounded-sm bg-interactive-teal/50"></div>
              <div className="w-3 h-3 rounded-sm bg-interactive-teal/70"></div>
              <div className="w-3 h-3 rounded-sm bg-interactive-teal"></div>
            </div>
            <span>More</span>
          </div>
        </div>

        {/* Content Stats */}
        <div className="bg-surface-container-lowest border border-outline-variant p-8 rounded-2xl shadow-sm flex flex-col">
          <h3 className="font-headline-md font-bold text-primary mb-6">Content Overview</h3>
          <div className="flex-1 flex flex-col justify-between">
            {contentStats.map((stat, i) => (
              <div key={stat.label} className="flex items-center justify-between py-4 border-b border-surface-variant last:border-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-on-surface-variant">
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <span className="font-body-md font-medium text-on-surface">{stat.label}</span>
                </div>
                <span className="font-mono-stats text-xl font-bold text-primary">{stat.value}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
