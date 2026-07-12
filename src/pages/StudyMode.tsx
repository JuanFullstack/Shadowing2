import { 
  Play, Pause, Square, RotateCcw, SkipBack, SkipForward,
  FastForward, Rewind, Plus, Edit2, BookmarkPlus, MessageSquare, GripVertical, Check, Subtitles, Settings, ChevronLeft
} from 'lucide-react';
import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import YouTube from 'react-youtube';
import type { YouTubePlayer } from 'react-youtube';
import { cn } from '../lib/utils';
import { useAppStore } from '../store';

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  const ms = Math.floor((seconds % 1) * 1000);
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}.${ms.toString().padStart(3, '0')}`;
}

export function StudyMode() {
  const [searchParams] = useSearchParams();
  const videoId = searchParams.get('id');
  const video = useAppStore(state => state.videos.find(v => v.id === videoId));
  const addSavedPhrase = useAppStore(state => state.addSavedPhrase);

  const [showEn, setShowEn] = useState(true);
  const [showEs, setShowEs] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState('1.00x');
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [contextMenu, setContextMenu] = useState<{x: number, y: number, text: string} | null>(null);
  
  const [player, setPlayer] = useState<YouTubePlayer | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [currentIntervalIdx, setCurrentIntervalIdx] = useState(0);
  const [isContinuous, setIsContinuous] = useState(false);

  const reqRef = useRef<number>();

  const speeds = ['0.50x', '0.75x', '0.90x', '1.00x', '1.10x', '1.25x'];
  const jumps = [
    { label: '-5s', value: -5 },
    { label: '-2s', value: -2 },
    { label: '-1s', value: -1 },
    { label: '+1s', value: 1 },
    { label: '+2s', value: 2 },
    { label: '+5s', value: 5 },
  ];

  const intervals = video?.intervals || [];
  const activeInterval = intervals[currentIntervalIdx];

  // Sync playback speed
  useEffect(() => {
    if (player) {
      player.setPlaybackRate(parseFloat(playbackSpeed.replace('x', '')));
    }
  }, [playbackSpeed, player]);

  // Animation frame for precise timing update
  useEffect(() => {
    let active = true;
    const loop = async () => {
      if (player && isPlaying) {
        try {
          const time = await player.getCurrentTime();
          if (!active) return;
          setCurrentTime(time);
          
          if (!isContinuous && activeInterval) {
            // If we reach the end of the interval, stop
            if (time >= activeInterval.endTime) {
              player.pauseVideo();
              player.seekTo(activeInterval.startTime);
              setCurrentTime(activeInterval.startTime);
              setIsPlaying(false);
            }
          }
        } catch (err) {
          // Ignore
        }
      }
      if (active) {
        reqRef.current = requestAnimationFrame(loop);
      }
    };
    reqRef.current = requestAnimationFrame(loop);
    return () => {
      active = false;
      if (reqRef.current) cancelAnimationFrame(reqRef.current);
    };
  }, [player, isPlaying, isContinuous, activeInterval]);

  const handleReady = (event: any) => {
    setPlayer(event.target);
    if (activeInterval) {
      event.target.seekTo(activeInterval.startTime);
      setCurrentTime(activeInterval.startTime);
    }
  };

  const playPause = async () => {
    if (!player) return;
    if (isPlaying) {
      await player.pauseVideo();
      setIsPlaying(false);
    } else {
      await player.playVideo();
      setIsPlaying(true);
    }
  };

  const stop = async () => {
    if (!player || !activeInterval) return;
    await player.pauseVideo();
    await player.seekTo(activeInterval.startTime);
    setCurrentTime(activeInterval.startTime);
    setIsPlaying(false);
  };

  const restartVideo = async () => {
    if (!player) return;
    setCurrentIntervalIdx(0);
    const start = intervals[0]?.startTime || 0;
    await player.seekTo(start);
    await player.playVideo();
    setIsPlaying(true);
  };

  const restartInterval = async () => {
    if (!player || !activeInterval) return;
    await player.seekTo(activeInterval.startTime);
    await player.playVideo();
    setIsPlaying(true);
  };

  const prevInterval = async () => {
    if (currentIntervalIdx > 0) {
      const idx = currentIntervalIdx - 1;
      setCurrentIntervalIdx(idx);
      if (player && intervals[idx]) {
        await player.seekTo(intervals[idx].startTime);
        await player.playVideo();
        setIsPlaying(true);
      }
    }
  };

  const nextInterval = async () => {
    if (currentIntervalIdx < intervals.length - 1) {
      const idx = currentIntervalIdx + 1;
      setCurrentIntervalIdx(idx);
      if (player && intervals[idx]) {
        await player.seekTo(intervals[idx].startTime);
        await player.playVideo();
        setIsPlaying(true);
      }
    }
  };

  const jumpTime = async (seconds: number) => {
    if (!player) return;
    const currentTime = await player.getCurrentTime();
    const newTime = currentTime + seconds;
    await player.seekTo(newTime);
    setCurrentTime(newTime);
  };

  const handleTextSelection = (e: React.MouseEvent) => {
    const selection = window.getSelection();
    if (selection && selection.toString().trim().length > 0) {
      setContextMenu({
        x: e.clientX,
        y: e.clientY,
        text: selection.toString().trim()
      });
    } else {
      setContextMenu(null);
    }
  };

  useEffect(() => {
    const handleClickOutside = () => setContextMenu(null);
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const handleSavePhrase = () => {
    if (!video || !activeInterval || !contextMenu) return;
    
    addSavedPhrase({
      videoId: video.id,
      videoTitle: video.title,
      intervalId: activeInterval.id,
      phrase: contextMenu.text,
      translation: '', // User can add later
      startTime: activeInterval.startTime,
      endTime: activeInterval.endTime,
      notes: '',
      grammar: '',
      examples: '',
      status: 'pending',
      isFavorite: false,
      nextReview: Date.now()
    });
    
    // Add visual feedback
    alert("Saved phrase!");
    setContextMenu(null);
  };

  if (!video) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center h-[calc(100vh-64px)]">
        <h2 className="font-display-lg text-2xl mb-4 text-primary">No video selected</h2>
        <Link to="/" className="px-6 py-2 bg-secondary text-white rounded-lg font-bold">Go to Library</Link>
      </div>
    );
  }

  return (
    <div className="flex-1 flex overflow-hidden h-[calc(100vh-64px)] relative">
      
      {/* Left Panel: Video & Subtitles */}
      <div className="flex-1 flex flex-col h-full border-r border-outline-variant bg-surface-container-lowest relative z-10">
        
        {/* Top return link */}
        <div className="absolute top-4 left-4 z-20">
          <Link to="/" className="flex items-center gap-1 bg-black/60 text-white px-3 py-1.5 rounded-lg backdrop-blur-sm text-sm font-bold hover:bg-black/80 transition-colors">
            <ChevronLeft className="w-4 h-4" /> Library
          </Link>
        </div>

        {/* Video Area */}
        <div className="flex-1 bg-black flex flex-col relative min-h-0">
          <div className="w-full h-full relative pointer-events-none">
             <YouTube 
                videoId={video.youtubeId}
                className="absolute inset-0 w-full h-full opacity-80"
                opts={{
                  width: '100%',
                  height: '100%',
                  playerVars: {
                    autoplay: 0,
                    controls: 0,
                    disablekb: 1,
                    modestbranding: 1,
                    rel: 0,
                    showinfo: 0,
                    fs: 0,
                    origin: window.location.origin
                  }
                }}
                onReady={handleReady}
                onStateChange={(e) => {
                  setIsPlaying(e.data === 1);
                }}
             />
          </div>

          <div className="absolute top-4 right-4 z-20 flex gap-2">
            <button 
              onClick={() => setShowEn(!showEn)}
              className={cn("px-3 py-1 rounded font-label-caps text-xs backdrop-blur border transition-colors", showEn ? "bg-secondary text-white border-secondary" : "bg-black/50 text-white/50 border-white/20")}
            >
              EN
            </button>
            <button 
              onClick={() => setShowEs(!showEs)}
              className={cn("px-3 py-1 rounded font-label-caps text-xs backdrop-blur border transition-colors", showEs ? "bg-secondary text-white border-secondary" : "bg-black/50 text-white/50 border-white/20")}
            >
              ES
            </button>
          </div>
        </div>

        {/* Subtitles Display (Interactive) */}
        <div 
          className="h-48 shrink-0 bg-surface border-y border-outline-variant flex flex-col items-center justify-center p-8 gap-4 overflow-y-auto"
          onMouseUp={handleTextSelection}
        >
          {activeInterval ? (
            <>
              {showEn && (
                <p className="text-primary font-bold text-[28px] leading-relaxed max-w-4xl text-center selection:bg-secondary/30 selection:text-secondary cursor-text whitespace-pre-wrap">
                  {activeInterval.enText || "No english subtitle available"}
                </p>
              )}
              {showEn && showEs && <div className="w-16 h-px bg-outline-variant shrink-0"></div>}
              {showEs && (
                <p className="text-on-surface-variant italic text-[22px] max-w-4xl text-center selection:bg-secondary/30 selection:text-secondary cursor-text whitespace-pre-wrap">
                  {activeInterval.esText || "No spanish subtitle available"}
                </p>
              )}
              {!showEn && !showEs && (
                <div className="flex items-center gap-2 text-on-surface-variant/50">
                  <Subtitles className="w-5 h-5" />
                  <span className="font-label-caps tracking-widest uppercase">Subtitles Hidden</span>
                </div>
              )}
            </>
          ) : (
            <p className="text-on-surface-variant italic text-lg">No subtitles loaded for this interval.</p>
          )}
        </div>

        {/* Master Control Bar */}
        <div className="bg-surface-container-low p-6 shrink-0 flex flex-col gap-6 shadow-[0_-4px_24px_rgba(0,0,0,0.02)]">
          
          {/* Top Row: Progress & Jumps */}
          <div className="flex items-center justify-between gap-8">
            <div className="flex items-center gap-4 text-sm font-mono-stats text-on-surface-variant bg-surface px-4 py-2 rounded-lg border border-outline-variant shadow-sm shrink-0">
              <span className="font-bold text-primary">{formatTime(currentTime)}</span>
              <div className="w-px h-4 bg-outline-variant"></div>
              <span>Interval {currentIntervalIdx + 1} of {intervals.length}</span>
            </div>
            
            <div className="flex-1 max-w-2xl">
              <div className="w-full h-2 bg-surface-variant rounded-full cursor-pointer relative overflow-hidden group">
                <div 
                  className="absolute left-0 top-0 h-full bg-interactive-teal transition-all"
                  style={{ width: `${(currentIntervalIdx / Math.max(intervals.length - 1, 1)) * 100}%` }}
                ></div>
                <div 
                  className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-interactive-teal rounded-full shadow opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ left: `calc(${(currentIntervalIdx / Math.max(intervals.length - 1, 1)) * 100}% - 8px)` }}
                ></div>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {jumps.map(jump => (
                <button 
                  key={jump.label} 
                  onClick={() => jumpTime(jump.value)}
                  className="w-10 h-8 flex items-center justify-center rounded bg-surface border border-outline-variant hover:bg-surface-container-high transition-colors text-xs font-mono-stats text-on-surface font-medium active:scale-95"
                >
                  {jump.label}
                </button>
              ))}
            </div>
          </div>

          {/* Bottom Row: Playback & Speed */}
          <div className="flex items-center justify-between">
            <div className="flex bg-surface rounded-lg border border-outline-variant p-1 shadow-sm">
              {speeds.map(speed => (
                <button 
                  key={speed}
                  onClick={() => setPlaybackSpeed(speed)}
                  className={cn("px-4 py-1.5 rounded-md font-mono-stats text-sm transition-colors", playbackSpeed === speed ? "bg-secondary text-white font-bold" : "text-on-surface-variant hover:text-primary hover:bg-surface-container-low")}
                >
                  {speed}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button onClick={restartVideo} className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center text-primary hover:bg-surface transition-colors bg-surface-container shadow-sm group" title="Restart Video">
                <RotateCcw className="w-5 h-5 group-hover:-rotate-45 transition-transform" />
              </button>
              
              <div className="w-px h-8 bg-outline-variant mx-2"></div>

              <button onClick={prevInterval} className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center text-primary hover:bg-surface transition-colors bg-surface-container shadow-sm" title="Previous Interval">
                <SkipBack className="w-5 h-5" />
              </button>
              
              <button onClick={restartInterval} className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center text-primary hover:bg-surface transition-colors bg-surface-container shadow-sm" title="Restart Interval">
                <Rewind className="w-5 h-5" />
              </button>

              <button 
                onClick={playPause}
                className="w-16 h-16 rounded-full bg-secondary text-on-secondary flex items-center justify-center hover:bg-secondary-container shadow-[0_4px_12px_rgba(75,65,225,0.4)] transition-all hover:scale-105 active:scale-95" 
                title={isPlaying ? "Pause" : "Play Interval"}
              >
                {isPlaying ? <Pause className="w-8 h-8 fill-white" /> : <Play className="w-8 h-8 fill-white ml-1" />}
              </button>

              <button onClick={stop} className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center text-primary hover:bg-surface transition-colors bg-surface-container shadow-sm" title="Stop">
                <Square className="w-5 h-5 fill-primary" />
              </button>

              <button onClick={nextInterval} className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center text-primary hover:bg-surface transition-colors bg-surface-container shadow-sm" title="Next Interval">
                <SkipForward className="w-5 h-5" />
              </button>
              
              <div className="w-px h-8 bg-outline-variant mx-2"></div>
              
              <button 
                onClick={() => setIsContinuous(!isContinuous)}
                className={cn("px-6 py-3 rounded-full border-2 font-bold transition-colors shadow-sm flex items-center gap-2", isContinuous ? "bg-secondary/10 border-secondary text-secondary" : "bg-surface border-outline-variant text-on-surface-variant hover:text-primary")}
                title="Play Continuous (Ignore Intervals)"
              >
                <FastForward className="w-5 h-5" />
                <span>Continuous</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel: Interval List & Editor */}
      <div className={cn("w-[400px] bg-surface-container-lowest flex flex-col h-full border-l border-outline-variant shrink-0 transition-all duration-300", isEditorOpen ? "w-[500px]" : "w-[350px]")}>
        <div className="p-4 border-b border-outline-variant flex items-center justify-between bg-surface-container shrink-0">
          <span className="font-headline-md font-bold text-primary">Intervals ({intervals.length})</span>
          <button 
            onClick={() => setIsEditorOpen(!isEditorOpen)}
            className={cn("px-4 py-2 rounded-lg font-label-caps text-sm font-bold flex items-center gap-2 transition-colors", isEditorOpen ? "bg-secondary text-white shadow-md" : "bg-surface border border-outline-variant text-primary hover:bg-surface-container-high")}
          >
            <Edit2 className="w-4 h-4" />
            {isEditorOpen ? "Close Editor" : "Edit Mode"}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
          {intervals.map((interval, idx) => {
            const isActive = currentIntervalIdx === idx;
            return (
              <div 
                key={interval.id}
                onClick={async () => {
                  setCurrentIntervalIdx(idx);
                  if (player) {
                    await player.seekTo(interval.startTime);
                    if (!isPlaying) await player.playVideo();
                    setIsPlaying(true);
                  }
                }}
                className={cn(
                  "p-4 rounded-xl border-l-4 shadow-sm transition-all relative group cursor-pointer", 
                  isActive 
                    ? (isEditorOpen ? "border-secondary bg-surface" : "border-secondary bg-surface-container-low") 
                    : "border-transparent hover:border-outline-variant hover:bg-surface bg-surface-container-lowest"
                )}
              >
                <div className="flex justify-between items-start mb-2">
                  <div className={cn("font-mono-stats text-sm flex gap-2 text-on-surface-variant px-2 py-1 rounded border", isActive ? "bg-white border-outline-variant" : "border-transparent")}>
                    <span>{formatTime(interval.startTime)}</span>
                    <span className="text-outline-variant">→</span>
                    <span>{formatTime(interval.endTime)}</span>
                  </div>
                  {isEditorOpen && isActive && (
                    <button className="text-secondary hover:bg-secondary/10 p-1.5 rounded transition-colors text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                      <RotateCcw className="w-3 h-3" /> Split
                    </button>
                  )}
                </div>
                {isEditorOpen && isActive ? (
                  <div className="space-y-2">
                    <textarea className="w-full text-sm font-medium text-primary bg-white border border-outline-variant rounded p-2 focus:ring-1 focus:ring-secondary focus:border-secondary outline-none resize-none" rows={2} defaultValue={interval.enText} />
                    <textarea className="w-full text-sm italic text-on-surface-variant bg-white border border-outline-variant rounded p-2 focus:ring-1 focus:ring-secondary focus:border-secondary outline-none resize-none" rows={2} defaultValue={interval.esText} />
                  </div>
                ) : (
                  <>
                    <p className={cn("text-sm font-bold mb-1 line-clamp-2", isActive ? "text-primary" : "text-primary/70")}>{interval.enText || "-"}</p>
                    <p className={cn("text-sm italic line-clamp-2", isActive ? "text-on-surface-variant" : "text-on-surface-variant/70")}>{interval.esText || "-"}</p>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Custom Context Menu */}
      {contextMenu && (
        <div 
          className="fixed bg-white border border-outline-variant shadow-xl rounded-lg py-2 w-56 z-50 animate-in fade-in zoom-in duration-150"
          style={{ top: contextMenu.y + 10, left: contextMenu.x }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="px-4 py-2 border-b border-surface-variant mb-1 bg-surface-container-lowest">
            <p className="text-xs text-on-surface-variant font-label-caps mb-1">Selected Text:</p>
            <p className="text-sm font-bold text-primary truncate">"{contextMenu.text}"</p>
          </div>
          <button 
            onClick={handleSavePhrase}
            className="w-full text-left px-4 py-2.5 text-sm hover:bg-surface-container-low flex items-center gap-3 transition-colors text-primary font-medium group"
          >
            <BookmarkPlus className="w-4 h-4 text-secondary group-hover:scale-110 transition-transform" />
            Save Word
          </button>
          <button 
            onClick={handleSavePhrase}
            className="w-full text-left px-4 py-2.5 text-sm hover:bg-surface-container-low flex items-center gap-3 transition-colors text-primary font-medium group"
          >
            <Subtitles className="w-4 h-4 text-interactive-teal group-hover:scale-110 transition-transform" />
            Save Phrase & Interval
          </button>
          <button 
            onClick={handleSavePhrase}
            className="w-full text-left px-4 py-2.5 text-sm hover:bg-surface-container-low flex items-center gap-3 transition-colors text-primary font-medium group"
          >
            <MessageSquare className="w-4 h-4 text-pending-amber group-hover:scale-110 transition-transform" />
            Add Note
          </button>
        </div>
      )}
    </div>
  );
}
