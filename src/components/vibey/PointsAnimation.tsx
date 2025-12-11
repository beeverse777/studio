'use client';

interface PointsAnimationProps {
  points: number;
}

const PointsAnimation = ({ points }: PointsAnimationProps) => {
  if (points === 0) return null;

  const isPositive = points > 0;
  const colorClass = isPositive ? 'text-green-500' : 'text-red-500';

  return (
    <div className="absolute inset-x-0 -top-12 flex justify-center pointer-events-none z-20">
      <div className={`animate-points-float-up text-xl font-bold ${colorClass} drop-shadow-lg`}>
        {isPositive ? `+${points}` : points} Vibe Points
      </div>
    </div>
  );
};

export default PointsAnimation;
