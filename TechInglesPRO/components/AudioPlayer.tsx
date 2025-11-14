import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ErrorIcon, RefreshIcon } from './icons';

// Icons
const LoadingSpinner = () => <div className="w-5 h-5 border-2 border-gray-500 border-t-blue-500 rounded-full animate-spin"></div>;
const PlayIcon = () => <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M6.3 5.18a1 1 0 011.4 0l6 4.5a1 1 0 010 1.64l-6 4.5a1 1 0 01-1.4-1.64L11.45 11 6.3 6.82a1 1 0 010-1.64z"/></svg>;
const PauseIcon = () => <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M5 6a1 1 0 011-1h2a1 1 0 011 1v8a1 1 0 01-1 1H6a1 1 0 01-1-1V6zm7-1a1 1 0 00-1 1v8a1 1 0 001 1h2a1 1 0 001-1V6a1 1 0 00-1-1h-2z"/></svg>;


interface AudioPlayerProps {
  src: string;
}

const formatTime = (time: number) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};

const AudioPlayer: React.FC<AudioPlayerProps> = ({ src }) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  const onLoadedMetadata = useCallback(() => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
      setIsLoading(false);
    }
  }, []);

  const onTimeUpdate = useCallback(() => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  }, []);

  const onCanPlay = useCallback(() => {
    setIsLoading(false);
  }, []);
  
  const onWaiting = useCallback(() => {
    setIsLoading(true);
  }, []);
  
  const onError = useCallback(() => {
    setIsLoading(false);
    setError('Audio file could not be loaded.');
  }, []);
  
  const onEnded = useCallback(() => {
      setIsPlaying(false);
      setCurrentTime(0); // Reset on end for replay
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Reset state for new src
    setIsPlaying(false);
    setIsLoading(false);
    setError('');
    setCurrentTime(0);
    setDuration(0);
    
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('canplay', onCanPlay);
    audio.addEventListener('waiting', onWaiting);
    audio.addEventListener('error', onError);
    audio.addEventListener('ended', onEnded);
    
    return () => {
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('canplay', onCanPlay);
      audio.removeEventListener('waiting', onWaiting);
      audio.removeEventListener('error', onError);
      audio.removeEventListener('ended', onEnded);
    };
  }, [src, onLoadedMetadata, onTimeUpdate, onCanPlay, onWaiting, onError, onEnded]);

  const togglePlay = useCallback(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        setIsLoading(true);
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise.then(() => {
            setIsPlaying(true);
          }).catch(e => {
            console.error("Playback error:", e);
            // The 'error' event on the audio element will handle the UI state for loading failures.
            // This catch is a fallback for other potential playback issues.
            setIsLoading(false);
          });
        }
      }
    }
  }, [isPlaying]);

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current && progressRef.current && duration) {
        const rect = progressRef.current.getBoundingClientRect();
        const clickPosition = e.clientX - rect.left;
        const width = rect.width;
        const seekTime = (clickPosition / width) * duration;
        audioRef.current.currentTime = seekTime;
        setCurrentTime(seekTime);
    }
  };

  const retryLoad = useCallback(() => {
    if (audioRef.current) {
        setError('');
        setIsLoading(true);
        audioRef.current.load(); // Explicitly try to load the source again
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise.then(() => {
            setIsPlaying(true);
          }).catch(e => {
            console.error("Playback error on retry:", e);
            // The 'error' event will handle the UI state for loading failures.
            setIsLoading(false);
          });
        }
    }
  }, []);
  
  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;

  if (error) {
    return (
      <div className="w-full h-12 my-2 flex items-center justify-between bg-red-900/20 border border-red-800/50 rounded-lg px-3">
        <div className="flex items-center gap-2">
            <ErrorIcon />
            <p className="text-red-400 text-sm">{error}</p>
        </div>
        <button 
            onClick={retryLoad} 
            className="flex items-center gap-1 text-xs bg-red-800/50 text-red-200 px-2 py-1 rounded hover:bg-red-700 transition"
            aria-label="Retry loading audio"
        >
            <RefreshIcon />
            Retry
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 my-2 bg-gray-900/50 p-2 rounded-lg">
      <audio ref={audioRef} src={src} preload="none" className="hidden" />
      <button
        onClick={togglePlay}
        disabled={isLoading && !isPlaying}
        className="w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-full bg-gray-700 text-white hover:bg-gray-600 disabled:opacity-50 disabled:cursor-wait transition"
        aria-label={isPlaying ? 'Pause audio' : 'Play audio'}
      >
        {isLoading ? <LoadingSpinner /> : isPlaying ? <PauseIcon /> : <PlayIcon />}
      </button>
      <div className="flex items-center gap-2 w-full">
        <span className="text-xs text-gray-400 font-mono w-10 text-center">{formatTime(currentTime)}</span>
        <div 
            ref={progressRef}
            onClick={handleSeek}
            className="w-full h-1.5 bg-gray-700 rounded-full cursor-pointer group"
        >
            <div className="bg-gray-600 h-full rounded-full relative">
                <div 
                    className="bg-blue-500 h-full rounded-full absolute" 
                    style={{ width: `${progressPercentage}%` }}
                ></div>
            </div>
        </div>
        <span className="text-xs text-gray-400 font-mono w-10 text-center">{formatTime(duration)}</span>
      </div>
    </div>
  );
};

export default AudioPlayer;
