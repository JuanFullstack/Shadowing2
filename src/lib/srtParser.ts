export interface ParsedSubtitle {
  id: string;
  startTime: number;
  endTime: number;
  text: string;
}

function timeToSeconds(timeStr: string): number {
  const [hours, minutes, secondsAndMs] = timeStr.split(':');
  const [seconds, ms] = secondsAndMs.split(',');
  return (
    parseInt(hours, 10) * 3600 +
    parseInt(minutes, 10) * 60 +
    parseInt(seconds, 10) +
    parseInt(ms, 10) / 1000
  );
}

export function parseSrt(srtContent: string): ParsedSubtitle[] {
  if (!srtContent) return [];
  
  const blocks = srtContent.trim().split(/\n\s*\n/);
  const subtitles: ParsedSubtitle[] = [];

  for (const block of blocks) {
    const lines = block.split('\n');
    if (lines.length >= 3) {
      const id = lines[0].trim();
      const timeLine = lines[1];
      const textLines = lines.slice(2);
      
      const timeMatch = timeLine.match(/(\d{2}:\d{2}:\d{2},\d{3})\s*-->\s*(\d{2}:\d{2}:\d{2},\d{3})/);
      if (timeMatch) {
        subtitles.push({
          id,
          startTime: timeToSeconds(timeMatch[1]),
          endTime: timeToSeconds(timeMatch[2]),
          text: textLines.join('\n').trim(),
        });
      }
    }
  }

  return subtitles;
}

const generateId = () => Math.random().toString(36).substring(2, 9);

export function mergeSubtitles(en: ParsedSubtitle[], es: ParsedSubtitle[]): { id: string, startTime: number, endTime: number, enText: string, esText: string }[] {
  // Simple merge based on index. In a real app, this might need time-based matching.
  // Assuming both files have identical timings/segments.
  const merged = [];
  const length = Math.max(en.length, es.length);
  for (let i = 0; i < length; i++) {
    const enSub = en[i];
    const esSub = es[i];
    if (enSub || esSub) {
      merged.push({
        id: generateId(),
        startTime: enSub ? enSub.startTime : (esSub ? esSub.startTime : 0),
        endTime: enSub ? enSub.endTime : (esSub ? esSub.endTime : 0),
        enText: enSub ? enSub.text : '',
        esText: esSub ? esSub.text : '',
      });
    }
  }
  return merged;
}

export function extractYoutubeId(url: string): string | null {
  const regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[7].length === 11) ? match[7] : null;
}
