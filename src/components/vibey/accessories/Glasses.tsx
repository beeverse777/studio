'use client';

const Glasses = () => {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
      <g transform="translate(0, 10)">
        <path d="M 75 115 C 65 105, 65 125, 75 115" fill="none" stroke="#333" strokeWidth="4" />
        <path d="M 125 115 C 135 105, 135 125, 125 115" fill="none" stroke="#333" strokeWidth="4" />
        <circle cx="85" cy="115" r="12" fill="none" stroke="#333" strokeWidth="4"/>
        <circle cx="115" cy="115" r="12" fill="none" stroke="#333" strokeWidth="4"/>
        <line x1="97" y1="115" x2="103" y2="115" stroke="#333" strokeWidth="4"/>
      </g>
    </svg>
  );
};

export default Glasses;
