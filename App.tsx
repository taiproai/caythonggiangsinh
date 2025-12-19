
import React, { useState } from 'react';
import ChristmasTreeScene from './components/ChristmasTreeScene';
import UIOverlay from './components/UIOverlay';

const App: React.FC = () => {
  const [autoRotate, setAutoRotate] = useState(true);

  return (
    <div className="relative w-screen h-screen bg-black overflow-hidden">
      {/* 3D Scene Layer */}
      <ChristmasTreeScene autoRotate={autoRotate} />

      {/* UI Controls and Information Overlay */}
      <UIOverlay 
        autoRotate={autoRotate} 
        onToggleRotate={() => setAutoRotate(!autoRotate)} 
      />

      {/* Footer Branding */}
      <div className="absolute bottom-4 left-0 w-full flex justify-center pointer-events-none">
        <p className="text-white/30 text-xs font-light tracking-widest uppercase">
          Magical Holiday Experience &bull; 2024
        </p>
      </div>
    </div>
  );
};

export default App;
