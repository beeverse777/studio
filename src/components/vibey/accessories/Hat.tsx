'use client';

const Hat = () => {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
      <g transform="translate(65, 40) scale(0.4)">
        <path
          d="M 50,50 Q 100,0 150,50 L 150,60 L 50,60 Z"
          fill="#A52A2A"
          stroke="#000"
          strokeWidth="4"
        />
        <rect x="40" y="60" width="120" height="10" fill="#A52A2A" stroke="#000" strokeWidth="4" />
      </g>
    </svg>
  );
};

export default Hat;
