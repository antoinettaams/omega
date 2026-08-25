import React, { useState, useRef } from 'react';
import { WatchColor, WatchVariant } from '../types';
import { COLOR_VARIANTS } from '../data/productData';
import { Maximize2, X, Sparkles, Check, Play, Film, Volume2, VolumeX, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProductGalleryProps {
  selectedColor: WatchColor;
  onSelectColor: (color: WatchColor) => void;
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({
  selectedColor,
  onSelectColor,
}) => {
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const currentVariant: WatchVariant = COLOR_VARIANTS[selectedColor] || COLOR_VARIANTS.bleu;
  const currentVideo = currentVariant.video;

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Main Video Container */}
      <div className="relative w-full aspect-square sm:aspect-[4/5] bg-gradient-to-b from-slate-950 via-black to-slate-950 rounded-2xl overflow-hidden border border-slate-800 shadow-xl flex items-center justify-center group">
        {/* Badges overlay */}
        <div className="absolute top-3.5 left-3.5 z-10 flex flex-col gap-1.5 pointer-events-none">
          <span className="bg-red-600 text-white font-extrabold text-xs px-2.5 py-1 rounded-md uppercase tracking-wider shadow-sm flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> -34% PROMO
          </span>
          <span className="bg-emerald-600/90 text-white font-bold text-[10px] px-2.5 py-0.5 rounded-md uppercase tracking-wider flex items-center gap-1 shadow-xs backdrop-blur-xs">
            <Film className="w-3 h-3" /> Vidéo Réelle 100%
          </span>
        </div>

        {/* Action buttons top right: Sound & Zoom */}
        <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-2">
          {/* Sound toggle */}
          <button
            type="button"
            onClick={toggleMute}
            className="bg-slate-900/90 hover:bg-slate-800 text-slate-200 p-2.5 rounded-full shadow-md transition-transform transform active:scale-95 cursor-pointer border border-slate-700/80"
            title={isMuted ? 'Activer le son' : 'Couper le son'}
            aria-label="Contrôle du son"
            id="btn-toggle-sound"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 text-slate-400" />
            ) : (
              <Volume2 className="w-4 h-4 text-amber-400" />
            )}
          </button>

          {/* Zoom / Fullscreen trigger button */}
          <button
            onClick={() => setIsLightboxOpen(true)}
            className="bg-slate-900/90 hover:bg-slate-800 text-slate-200 p-2.5 rounded-full shadow-md transition-transform transform active:scale-95 cursor-pointer border border-slate-700/80"
            title="Plein écran"
            aria-label="Agrandir la vidéo"
            id="btn-zoom-video"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>

        {/* Main Product Video */}
        <AnimatePresence mode="wait">
          {currentVideo && (
            <motion.div
              key={`video-main-${selectedColor}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full flex items-center justify-center bg-black relative cursor-pointer"
              onClick={togglePlay}
            >
              <video
                ref={videoRef}
                src={currentVideo}
                autoPlay
                loop
                muted={isMuted}
                playsInline
                className="w-full h-full object-cover sm:object-contain"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              />

              {/* Play / Pause overlay flash */}
              {!isPlaying && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center pointer-events-none">
                  <div className="bg-amber-500 text-slate-950 p-4 rounded-full shadow-xl">
                    <Play className="w-8 h-8 fill-current translate-x-0.5" />
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Watermark / Color indicator bar */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <div className="bg-slate-950/90 backdrop-blur-md px-3 py-1.5 rounded-lg text-[11px] font-medium text-slate-300 border border-slate-800 shadow-md flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full border border-white/50" style={{ backgroundColor: currentVariant.colorCode }} />
            <span>Vidéo :</span>
            <strong className="text-white font-bold">{currentVariant.name}</strong>
          </div>

          <div className="bg-slate-950/90 backdrop-blur-md px-2.5 py-1.5 rounded-lg text-[10px] text-amber-400 font-semibold border border-amber-500/30 flex items-center gap-1">
            <span>Cliquez pour pause / lecture</span>
          </div>
        </div>
      </div>

      {/* Video Selector Thumbnails */}
      <div className="space-y-1.5">
        <span className="text-xs font-bold text-slate-700 flex items-center gap-1">
          <Film className="w-3.5 h-3.5 text-amber-600" />
          Sélectionnez la vidéo de votre modèle :
        </span>
        <div className="grid grid-cols-4 gap-2.5">
          {(Object.keys(COLOR_VARIANTS) as WatchColor[]).map((colKey) => {
            const variant = COLOR_VARIANTS[colKey];
            const isSelected = selectedColor === colKey;

            return (
              <button
                key={colKey}
                onClick={() => onSelectColor(colKey)}
                className={`relative aspect-[3/4] rounded-xl overflow-hidden border-2 transition-all bg-black flex flex-col items-center justify-center cursor-pointer group ${
                  isSelected
                    ? 'border-amber-500 ring-2 ring-amber-500/30 shadow-md scale-102'
                    : 'border-slate-800 hover:border-slate-600 opacity-70 hover:opacity-100'
                }`}
                id={`thumb-video-${colKey}`}
              >
                {/* Embedded miniature looped preview */}
                {variant.video ? (
                  <video
                    src={variant.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover pointer-events-none"
                  />
                ) : (
                  <div className="w-full h-full bg-slate-900 flex items-center justify-center">
                    <Film className="w-5 h-5 text-slate-500" />
                  </div>
                )}

                {/* Gradient overlay for label */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30 pointer-events-none" />

                {/* Top Badge */}
                <div className="absolute top-1.5 inset-x-1.5 flex justify-between items-center pointer-events-none">
                  <span
                    className="w-3 h-3 rounded-full border border-white shadow-xs"
                    style={{ backgroundColor: variant.colorCode }}
                  />
                  {isSelected ? (
                    <span className="bg-amber-500 text-slate-950 rounded-full p-0.5 shadow-xs">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                  ) : (
                    <span className="bg-black/60 text-white rounded-full p-0.5">
                      <Play className="w-2 h-2 fill-current" />
                    </span>
                  )}
                </div>

                {/* Bottom Color name */}
                <span className="absolute bottom-1.5 inset-x-1 text-center font-bold text-[11px] text-white tracking-wide truncate pointer-events-none">
                  {variant.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox / Fullscreen Video Modal */}
      {isLightboxOpen && currentVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in"
          onClick={() => setIsLightboxOpen(false)}
        >
          <button
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 text-white p-2.5 rounded-full cursor-pointer transition-colors"
            id="close-lightbox"
          >
            <X className="w-6 h-6" />
          </button>
          <div
            className="max-w-md max-h-[90vh] w-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              src={currentVideo}
              autoPlay
              loop
              controls
              playsInline
              className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl border border-slate-800"
            />
          </div>
        </div>
      )}
    </div>
  );
};

