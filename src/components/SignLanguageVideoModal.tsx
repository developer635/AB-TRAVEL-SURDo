import React, { useRef, useEffect, useState } from 'react';
import { useAccessibility } from '../context/AccessibilityContext';
import { useLanguage } from '../context/LanguageContext';
import { 
  X, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize2, 
  Sparkles,
  Send,
  RotateCcw
} from 'lucide-react';

export const SignLanguageVideoModal: React.FC = () => {
  const { signLanguageModalOpen, closeSignVideoModal } = useAccessibility();
  const { t, language } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (signLanguageModalOpen && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {
        // Autoplay policy fallback: mute and play
        if (videoRef.current) {
          videoRef.current.muted = true;
          setIsMuted(true);
          videoRef.current.play().catch(() => {});
        }
      });
    } else if (!signLanguageModalOpen && videoRef.current) {
      videoRef.current.pause();
    }
  }, [signLanguageModalOpen]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && signLanguageModalOpen) {
        closeSignVideoModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [signLanguageModalOpen, closeSignVideoModal]);

  if (!signLanguageModalOpen) return null;

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    setCurrentTime(videoRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    setDuration(videoRef.current.duration);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!videoRef.current) return;
    const time = Number(e.target.value);
    videoRef.current.currentTime = time;
    setCurrentTime(time);
  };

  const handleFullscreen = () => {
    if (!videoRef.current) return;
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sign-video-title"
    >
      <div className="relative w-full max-w-3xl bg-slate-900 text-white rounded-3xl shadow-2xl overflow-hidden border border-white/20 flex flex-col max-h-[95vh]">
        
        {/* Top Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 bg-[#102B50] border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 id="sign-video-title" className="text-sm sm:text-base font-extrabold leading-tight text-white">
                {language === 'uz' ? "AB Travel Surdo — Video-yo'riqnoma" : language === 'ru' ? "AB Travel Surdo — Видео-инструкция" : "AB Travel Surdo — Video Guide"}
              </h2>
              <p className="text-[11px] text-emerald-400 font-medium">
                {language === 'uz' ? "Imo-ishora tili va vizual tushuntirish bilan" : language === 'ru' ? "С жестовым языком и визуальным сопровождением" : "With Sign Language & Visual Interpreter"}
              </p>
            </div>
          </div>

          <button
            onClick={closeSignVideoModal}
            className="p-2 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition focus-visible:outline-white"
            aria-label="Yopish"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Player Container */}
        <div className="relative bg-black flex-1 flex flex-col justify-center overflow-hidden">
          <div className="relative aspect-video w-full bg-black flex items-center justify-center">
            
            {/* Real HTML5 Video element */}
            <video
              ref={videoRef}
              src="/assets/surdo-guide.mp4"
              playsInline
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadedMetadata}
              onEnded={() => setIsPlaying(false)}
              onClick={togglePlay}
              className="w-full h-full object-contain cursor-pointer"
            />

            {/* Badges on top of video */}
            <div className="absolute top-4 left-4 flex items-center gap-2 pointer-events-none z-10">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-[11px] font-bold text-white shadow">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                <span>SURDO GUIDE</span>
              </span>
              <span className="px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-[11px] text-emerald-400 font-bold shadow">
                100% Vizual
              </span>
            </div>

            {/* Big center play icon when paused */}
            {!isPlaying && (
              <button
                onClick={togglePlay}
                className="absolute inset-0 flex items-center justify-center bg-black/30 group z-10"
                aria-label="Videoni davom ettirish"
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#0875D1] hover:bg-blue-600 text-white shadow-2xl flex items-center justify-center transition-transform group-hover:scale-110">
                  <Play className="w-8 h-8 fill-white ml-1" />
                </div>
              </button>
            )}
          </div>

          {/* Interactive Player Controls Bar */}
          <div className="bg-slate-950/90 border-t border-white/10 p-3 sm:px-6 sm:py-3.5 space-y-2">
            {/* Scrubber progress slider */}
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-mono text-slate-400 w-10 text-right">
                {formatTime(currentTime)}
              </span>
              <input
                type="range"
                min={0}
                max={duration || 100}
                value={currentTime}
                onChange={handleSeek}
                className="flex-1 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#43B849]"
              />
              <span className="text-[11px] font-mono text-slate-400 w-10">
                {formatTime(duration)}
              </span>
            </div>

            {/* Buttons Row */}
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-3">
                <button
                  onClick={togglePlay}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition"
                  title={isPlaying ? "Pauza" : "Ijro etish"}
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
                </button>

                <button
                  onClick={() => {
                    if (videoRef.current) {
                      videoRef.current.currentTime = 0;
                      videoRef.current.play();
                      setIsPlaying(true);
                    }
                  }}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition"
                  title="Qaytadan boshlash"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                <button
                  onClick={toggleMute}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition"
                  title={isMuted ? "Ovozni yoqish" : "Ovozni o'chirish"}
                >
                  {isMuted ? <VolumeX className="w-4 h-4 text-amber-400" /> : <Volume2 className="w-4 h-4" />}
                </button>
              </div>

              <div className="flex items-center gap-3">
                {/* Direct Telegram link */}
                <a
                  href="https://t.me/Xaydarov_099"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs shadow transition"
                  title="Telegram orqali bog'lanish"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Savollar: @Xaydarov_099</span>
                </a>

                <button
                  onClick={handleFullscreen}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition"
                  title="To'liq ekran"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer helper text */}
        <div className="px-6 py-3 bg-[#0b1d36] border-t border-white/10 flex items-center justify-between text-xs text-white/70">
          <span>AB Travel Surdo — O‘zbekiston bo‘ylab inklyuziv turizm xizmati</span>
          <button
            onClick={closeSignVideoModal}
            className="px-4 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition"
          >
            Yopish
          </button>
        </div>

      </div>
    </div>
  );
};
