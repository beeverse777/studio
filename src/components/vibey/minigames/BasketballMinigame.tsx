'use client';
import { useState, useRef } from 'react';
import { useSpring, animated } from '@react-spring/web';

const BASKETBALL_SIZE = 64;
const HOOP_WIDTH = 120;
const HOOP_HEIGHT = 120;
const RIM_Y = 220; // Relative to the game area
const RIM_CENTER_X = 750; // Relative to the game area

interface BasketballMinigameProps {
  onScore: (points: number) => void;
}

const BasketballMinigame = ({ onScore }: BasketballMinigameProps) => {
  const gameAreaRef = useRef<HTMLDivElement>(null);
  const hasScoredRef = useRef(false);

  const [{ xy }, api] = useSpring(() => ({
    xy: [100, 300],
    config: { mass: 1, tension: 500, friction: 50 },
  }));

  const handleDrag = ({ down, movement: [mx, my], velocity: [vx, vy], initial: [ix, iy] }: any) => {
    if (!down) {
      // Release
      api.start({
        xy: [ix + mx, iy + my],
        config: { velocity: [vx * 100, vy * 100], decay: true },
        onChange: (result) => {
            const [currentX, currentY] = result.value.xy;

            // Simple collision detection for scoring
            if (
              !hasScoredRef.current &&
              currentX > RIM_CENTER_X - HOOP_WIDTH / 4 &&
              currentX < RIM_CENTER_X + HOOP_WIDTH / 4 &&
              currentY > RIM_Y - 10 && currentY < RIM_Y + 10
            ) {
              hasScoredRef.current = true;
              onScore(25);
              // Reset after a short delay
              setTimeout(() => {
                hasScoredRef.current = false;
                api.start({ xy: [100, 300], immediate: true });
              }, 1000);
            }
        },
      });
    } else {
      // Dragging
      api.start({ xy: [ix + mx, iy + my], immediate: true });
    }
  };
  
    // This is a simplified placeholder for a proper drag hook.
    const bind = () => ({
        onMouseDown: (e: React.MouseEvent) => {
            let startX = e.clientX;
            let startY = e.clientY;
            let initialXY = xy.get();
            
            const handleMouseMove = (moveEvent: MouseEvent) => {
                const mx = moveEvent.clientX - startX;
                const my = moveEvent.clientY - startY;
                handleDrag({ down: true, movement: [mx, my], initial: initialXY });
            };

            const handleMouseUp = (upEvent: MouseEvent) => {
                const mx = upEvent.clientX - startX;
                const my = upEvent.clientY - startY;
                
                // Super basic velocity calculation
                const vx = mx / (upEvent.timeStamp - e.timeStamp);
                const vy = my / (upEvent.timeStamp - e.timeStamp);

                handleDrag({ down: false, movement: [mx, my], velocity: [vx, vy], initial: initialXY });

                window.removeEventListener('mousemove', handleMouseMove);
                window.removeEventListener('mouseup', handleMouseUp);
            };

            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
        }
    });


  return (
    <div ref={gameAreaRef} className="absolute inset-0 w-full h-full z-20 overflow-hidden">
      {/* Hoop */}
      <div style={{ position: 'absolute', top: 150, right: 100, width: HOOP_WIDTH, height: HOOP_HEIGHT }}>
        <svg viewBox="0 0 100 120" className="w-full h-full">
          <rect x="5" y="0" width="90" height="60" rx="5" fill="hsl(var(--card))" stroke="hsl(var(--border))" strokeWidth="3" />
          <rect x="25" y="20" width="50" height="30" fill="none" stroke="hsl(var(--primary))" strokeWidth="3" />
          <ellipse cx="50" cy="70" rx="35" ry="10" fill="none" stroke="hsl(355 75% 65%)" strokeWidth="4" />
          <path d="M 15 70 C 25 90, 35 110, 50 110 C 65 110, 75 90, 85 70" stroke="hsl(var(--foreground))" strokeWidth="2" fill="none" />
        </svg>
      </div>

      {/* Basketball */}
      <animated.div
        {...bind()}
        style={{
          x: xy.to(x => x),
          y: xy.to(y => y),
          width: BASKETBALL_SIZE,
          height: BASKETBALL_SIZE,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #F97316, #EA580C)',
          cursor: 'grab',
          touchAction: 'none',
          position: 'absolute',
          boxShadow: 'inset -5px -5px 10px rgba(0,0,0,0.3)',
        }}
      />
    </div>
  );
};

export default BasketballMinigame;
