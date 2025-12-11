'use client';

const Bowtie = () => {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
      <g transform="translate(85, 145) scale(0.3)">
        <path d="M 0 0 L 50 25 L 0 50 Z" fill="hsl(var(--primary))" stroke="#000" strokeWidth="4" />
        <path d="M 100 0 L 50 25 L 100 50 Z" fill="hsl(var(--primary))" stroke="#000" strokeWidth="4" />
        <circle cx="50" cy="25" r="8" fill="#fff" stroke="#000" strokeWidth="2"/>
      </g>
    </svg>
  );
};

export default Bowtie;
