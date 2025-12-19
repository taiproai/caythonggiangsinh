
import React from 'react';

interface UIOverlayProps {
  autoRotate: boolean;
  onToggleRotate: () => void;
}

const UIOverlay: React.FC<UIOverlayProps> = ({ autoRotate, onToggleRotate }) => {
  return (
    <>
      {/* Header Info */}
      <div className="absolute top-0 left-0 w-full p-8 text-center pointer-events-none select-none">
        <h1 className="text-4xl md:text-6xl font-serif text-white/90 tracking-tighter drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]">
          Giáng Sinh An Lành
        </h1>
        <p className="mt-2 text-white/50 text-sm font-light tracking-[0.2em] uppercase">
          Magical Particle Forest
        </p>
      </div>

      {/* Instructions & Controls */}
      <div className="absolute top-1/2 right-8 -translate-y-1/2 flex flex-col gap-6">
        <button 
          onClick={onToggleRotate}
          className="group relative flex items-center justify-center w-14 h-14 bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/20 rounded-full transition-all duration-300"
          title={autoRotate ? "Stop Rotation" : "Start Rotation"}
        >
          <i className={`fas ${autoRotate ? 'fa-pause' : 'fa-play'} text-white/70 group-hover:text-white transition-colors`}></i>
          <span className="absolute right-full mr-4 px-2 py-1 bg-black/80 text-white text-[10px] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity rounded uppercase tracking-widest pointer-events-none">
            {autoRotate ? 'Pause Rotation' : 'Resume Rotation'}
          </span>
        </button>

        <div className="group relative flex items-center justify-center w-14 h-14 bg-white/5 backdrop-blur-md border border-white/10 rounded-full cursor-help">
          <i className="fas fa-mouse text-white/40"></i>
          <div className="absolute right-full mr-4 p-4 bg-black/90 backdrop-blur-xl border border-white/10 text-white/70 text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-lg pointer-events-none translate-x-4 group-hover:translate-x-0">
            <p className="font-bold mb-2 text-white">INTERACTION</p>
            <ul className="space-y-1 text-[10px] tracking-wide">
              <li><span className="text-emerald-400">Drag</span> to orbit view</li>
              <li><span className="text-emerald-400">Scroll</span> to zoom in/out</li>
              <li><span className="text-emerald-400">Right Click</span> to pan</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Decorative Ornaments (UI only) */}
      <div className="absolute top-12 left-8 flex flex-col gap-2">
          <div className="w-1 h-12 bg-white/10 mx-auto"></div>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-500/80 to-red-800/80 border border-white/20 blur-[1px]"></div>
      </div>
      <div className="absolute top-12 left-20 hidden md:flex flex-col gap-2 opacity-60 scale-75">
          <div className="w-1 h-20 bg-white/10 mx-auto"></div>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500/80 to-emerald-800/80 border border-white/20 blur-[1px]"></div>
      </div>

      {/* Bottom Center Prompt */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 pointer-events-none">
        <div className="flex flex-col items-center gap-2 opacity-40">
           <div className="w-px h-10 bg-gradient-to-b from-transparent via-white to-transparent animate-pulse"></div>
           <p className="text-[10px] text-white tracking-[0.4em] uppercase">Scroll to Explore</p>
        </div>
      </div>
    </>
  );
};

export default UIOverlay;
