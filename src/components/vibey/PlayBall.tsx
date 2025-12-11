'use client';

import { useState } from 'react';

const PlayBall = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    (e.target as HTMLDivElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      setPosition({
        x: position.x + e.movementX,
        y: position.y + e.movementY,
      });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(false);
    (e.target as HTMLDivElement).releasePointerCapture(e.pointerId);
  };
  
  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
        touchAction: 'none',
      }}
      className="absolute bottom-1/4 right-1/4 w-16 h-16 cursor-grab active:cursor-grabbing z-20"
    >
      <div className="w-full h-full rounded-full bg-gradient-to-br from-red-400 to-red-600 shadow-lg animate-bounce">
         <div className="absolute inset-1 rounded-full bg-white/30" />
      </div>
    </div>
  );
};

export default PlayBall;
