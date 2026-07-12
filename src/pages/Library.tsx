import { Play, Edit2, Trash2, Calendar, Bookmark, Plus, Link as LinkIcon, UploadCloud, X, Loader2, CheckCircle2 } from 'lucide-react';
import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import { useAppStore } from '../store';
import { parseSrt, mergeSubtitles, extractYoutubeId } from '../lib/srtParser';

export function Library() {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [isFetching, setIsFetching] = useState(false);
  const [fetchSuccess, setFetchSuccess] = useState(false);
  
  const [enFile, setEnFile] = useState<File | null>(null);
  const [esFile, setEsFile] = useState<File | null>(null);
  const enFileInputRef = useRef<HTMLInputElement>(null);
  const esFileInputRef = useRef<HTMLInputElement>(null);
  
  const [autoSegment, setAutoSegment] = useState(true);
  const [extractVocab, setExtractVocab] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const { videos, addVideo, removeVideo } = useAppStore();

  const handleFetch = () => {
    if (!youtubeUrl) return;
    const id = extractYoutubeId(youtubeUrl);
    if (!id) {
      alert("Invalid YouTube URL");
      return;
    }
    setIsFetching(true);
    setTimeout(() => {
      setIsFetching(false);
      setFetchSuccess(true);
    }, 1000);
  };

  const handleProcess = async () => {
    if (!youtubeUrl) return;
    const yid = extractYoutubeId(youtubeUrl);
    if (!yid) return;

    setIsProcessing(true);

    try {
      const readText = (file: File | null) => {
        return new Promise<string>((resolve) => {
          if (!file) resolve('');
          else {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target?.result as string || '');
            reader.readAsText(file);
          }
        });
      };

      const enText = await readText(enFile);
      const esText = await readText(esFile);

      const enParsed = parseSrt(enText);
      const esParsed = parseSrt(esText);
      let intervals = mergeSubtitles(enParsed, esParsed);

      if (intervals.length === 0) {
        // Generate dummy intervals for testing if no SRT was provided
        const generateId = () => Math.random().toString(36).substring(2, 9);
        intervals = [
          { id: generateId(), startTime: 5, endTime: 10, enText: "Welcome to this language lesson.", esText: "Bienvenido a esta lección de idiomas." },
          { id: generateId(), startTime: 12, endTime: 18, enText: "We are practicing shadowing techniques.", esText: "Estamos practicando técnicas de shadowing." },
          { id: generateId(), startTime: 20, endTime: 25, enText: "Repeat after the native speaker.", esText: "Repite después del hablante nativo." },
        ];
      }

      const newVideo = {
        youtubeId: yid,
        title: `YouTube Video (${yid})`,
        image: `https://img.youtube.com/vi/${yid}/hqdefault.jpg`,
        duration: "00:00", // Would need YouTube API to fetch real duration
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        progress: 0,
        intervals
      };

      addVideo(newVideo);
      
      setIsProcessing(false);
      setIsModalOpen(false);
      
      // Reset form
      setYoutubeUrl('');
      setFetchSuccess(false);
      setEnFile(null);
      setEsFile(null);
    } catch (err) {
      console.error(err);
      setIsProcessing(false);
      alert("Error processing files");
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, setter: React.Dispatch<React.SetStateAction<File | null>>) => {
    if (e.target.files && e.target.files.length > 0) {
      setter(e.target.files[0]);
    }
  };

  return (
    <div className="p-4 md:p-margin-desktop max-w-max-content-width mx-auto">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="max-w-2xl">
          <h2 className="font-display-lg text-display-lg text-primary mb-2 tracking-tight">Resource Library</h2>
          <p className="text-on-surface-variant font-body-lg">Organize your training materials. Add YouTube lectures or news reports to break them down into phonetically digestible segments.</p>
        </div>
        <div className="flex items-center gap-2 bg-surface-container p-1 rounded-lg">
          <button className="px-4 py-2 bg-white shadow-sm rounded font-medium text-sm text-primary">All Units</button>
          <button className="px-4 py-2 text-on-surface-variant hover:bg-surface-container-high rounded font-medium text-sm transition-colors">In Progress</button>
          <button className="px-4 py-2 text-on-surface-variant hover:bg-surface-container-high rounded font-medium text-sm transition-colors">Mastered</button>
        </div>
      </div>

      {/* Video Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((video) => (
          <div key={video.id} className="bg-white academic-border rounded-xl overflow-hidden shadow-soft hover:shadow-md transition-standard group flex flex-col">
            <div className="relative aspect-video overflow-hidden bg-surface-container">
              <img src={video.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={video.title} />
              <Link to={`/study?id=${video.id}`} className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                <button className="bg-white text-primary w-12 h-12 rounded-full flex items-center justify-center shadow-xl active:scale-90 transition-transform pointer-events-none">
                  <Play className="w-6 h-6 fill-primary" />
                </button>
              </Link>
              <div className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] font-mono-stats px-1.5 py-0.5 rounded z-10">{video.duration}</div>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-headline-md text-lg font-bold text-primary group-hover:text-secondary transition-colors cursor-pointer">{video.title}</h3>
                  <div className="flex gap-1 shrink-0">
                    <button className="text-on-surface-variant hover:text-primary transition-colors p-1"><Edit2 className="w-4 h-4" /></button>
                    <button 
                      onClick={() => removeVideo(video.id)}
                      className="text-error-rose hover:bg-error-container p-1 rounded transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="flex gap-4 text-xs text-on-surface-variant mb-4 font-medium">
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {video.date}</span>
                  <span className="flex items-center gap-1"><Bookmark className="w-3.5 h-3.5" /> {video.intervals.length} Segments</span>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[11px] font-bold text-on-surface-variant mb-1 uppercase tracking-wider">
                  <span>Study Progress</span>
                  <span className={video.progress === 100 ? "text-success-sage" : "text-interactive-teal"}>{video.progress}%</span>
                </div>
                <div className="w-full h-1 bg-surface-container rounded-full overflow-hidden">
                  <div className={cn("h-full", video.progress === 100 ? "bg-success-sage" : "bg-interactive-teal")} style={{ width: `${video.progress}%` }}></div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Empty State / Add New Placeholder */}
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-surface-container-low border-2 border-dashed border-outline-variant rounded-xl flex flex-col items-center justify-center p-8 hover:bg-surface-container-high hover:border-secondary transition-all group min-h-[300px]"
        >
          <div className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center mb-4 text-on-surface-variant group-hover:bg-secondary group-hover:text-white transition-colors shadow-sm">
            <Plus className="w-8 h-8" />
          </div>
          <p className="font-bold text-primary mb-1">Import Content</p>
          <p className="text-sm text-on-surface-variant text-center px-4">Paste a YouTube link or upload local video files to start practicing.</p>
        </button>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-primary/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="bg-white w-full max-w-xl rounded-xl shadow-2xl relative z-10 overflow-hidden academic-border animate-in fade-in zoom-in duration-200">
            <div className="px-6 py-4 border-b border-outline-variant flex justify-between items-center bg-surface-container-low">
              <h3 className="font-headline-md text-xl text-primary font-bold">Import New Video</h3>
              <button onClick={() => setIsModalOpen(false)} className="hover:bg-surface-container-high rounded-full p-1 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-on-surface-variant mb-2 uppercase tracking-wide">YouTube Video URL</label>
                  <div className="flex gap-2">
                    <div className="relative flex-grow">
                      <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant opacity-50 w-5 h-5" />
                      <input 
                        type="text" 
                        value={youtubeUrl}
                        onChange={(e) => setYoutubeUrl(e.target.value)}
                        placeholder="https://youtube.com/watch?v=..." 
                        className={cn(
                          "w-full pl-10 pr-4 py-3 rounded-lg bg-surface border focus:ring-1 focus:outline-none transition-all",
                          fetchSuccess 
                            ? "border-success-sage focus:border-success-sage focus:ring-success-sage"
                            : "border-outline-variant focus:border-secondary focus:ring-secondary"
                        )}
                      />
                    </div>
                    <button 
                      onClick={handleFetch}
                      disabled={isFetching || !youtubeUrl}
                      className="bg-primary text-white px-6 rounded-lg font-semibold hover:bg-primary-container active:scale-95 transition-all disabled:opacity-50 flex items-center gap-2"
                    >
                      {isFetching ? <Loader2 className="w-4 h-4 animate-spin" /> : fetchSuccess ? <CheckCircle2 className="w-4 h-4" /> : 'Fetch'}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <input type="file" ref={enFileInputRef} className="hidden" accept=".srt" onChange={(e) => handleFileChange(e, setEnFile)} />
                  <div 
                    onClick={() => enFileInputRef.current?.click()}
                    className={cn(
                      "p-4 border border-dashed rounded-lg transition-colors cursor-pointer group bg-surface-container-lowest flex flex-col items-center gap-2 text-center",
                      enFile ? "border-success-sage bg-success-sage/5" : "border-outline-variant hover:border-secondary"
                    )}
                  >
                    <UploadCloud className={cn("opacity-60 group-hover:scale-110 transition-transform w-6 h-6", enFile ? "text-success-sage" : "text-secondary")} />
                    <span className="text-xs font-bold text-on-surface-variant uppercase">{enFile ? enFile.name : 'English SRT'}</span>
                    <span className="text-[10px] text-on-surface-variant opacity-60">{enFile ? 'Click to change' : 'Click to upload'}</span>
                  </div>
                  
                  <input type="file" ref={esFileInputRef} className="hidden" accept=".srt" onChange={(e) => handleFileChange(e, setEsFile)} />
                  <div 
                    onClick={() => esFileInputRef.current?.click()}
                    className={cn(
                      "p-4 border border-dashed rounded-lg transition-colors cursor-pointer group bg-surface-container-lowest flex flex-col items-center gap-2 text-center",
                      esFile ? "border-success-sage bg-success-sage/5" : "border-outline-variant hover:border-secondary"
                    )}
                  >
                    <UploadCloud className={cn("opacity-60 group-hover:scale-110 transition-transform w-6 h-6", esFile ? "text-success-sage" : "text-secondary")} />
                    <span className="text-xs font-bold text-on-surface-variant uppercase">{esFile ? esFile.name : 'Spanish SRT'}</span>
                    <span className="text-[10px] text-on-surface-variant opacity-60">{esFile ? 'Click to change' : 'Click to upload'}</span>
                  </div>
                </div>

                <button 
                  onClick={handleProcess}
                  disabled={isProcessing}
                  className="w-full py-4 bg-secondary text-white rounded-lg font-bold text-lg hover:brightness-110 active:scale-95 transition-all shadow-xl shadow-secondary/20 disabled:opacity-70 flex items-center justify-center gap-2"
                >
                  {isProcessing && <Loader2 className="w-5 h-5 animate-spin" />}
                  {isProcessing ? 'Processing...' : 'Process & Import Unit'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
