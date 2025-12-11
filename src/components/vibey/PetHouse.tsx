'use client';

const PetHouse = () => {
  return (
    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-80">
      <svg viewBox="0 0 300 240" className="w-full h-full">
        <defs>
          <filter id="house-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="10" stdDeviation="5" floodColor="rgba(0,0,0,0.15)" />
          </filter>
        </defs>
        
        {/* House Body */}
        <path 
          d="M 30 230 L 30 120 L 150 40 L 270 120 L 270 230 Z"
          fill="hsl(var(--card))"
          stroke="hsl(var(--border))"
          strokeWidth="4"
          filter="url(#house-shadow)"
        />
        
        {/* Roof */}
        <path
          d="M 20 125 L 150 30 L 280 125"
          fill="hsl(var(--primary))"
          stroke="hsl(var(--border))"
          strokeWidth="4"
          strokeLinejoin="round"
        />

        {/* Doorway */}
        <path
          d="M 120 230 L 120 170 A 30 30 0 0 1 180 170 L 180 230"
          fill="hsl(var(--background))"
          stroke="hsl(var(--border))"
          strokeWidth="3"
        />

        {/* Window */}
        <circle cx="220" cy="160" r="20" fill="hsl(var(--background))" stroke="hsl(var(--border))" strokeWidth="3" />
        <line x1="220" y1="140" x2="220" y2="180" stroke="hsl(var(--border))" strokeWidth="2" />
        <line x1="200" y1="160" x2="240" y2="160" stroke="hsl(var(--border))" strokeWidth="2" />

        {/* Pet Bed */}
        <ellipse cx="150" cy="225" rx="50" ry="15" fill="hsl(var(--secondary))" />
      </svg>
    </div>
  );
};

export default PetHouse;
