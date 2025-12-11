'use client';

interface PointsAnimationProps {
  points: number;
}

const PointsAnimation = ({ points }: PointsAnimationProps) => {
  if (points === 0) return null;

  return (
    <div className="absolute inset-x-0 -top-12 flex justify-center pointer-events-none">
      <div className="animate-points-float-up text-lg font-bold text-yellow-500 drop-shadow-md">
        +{points}
      </div>
    </div>
  );
};

export default PointsAnimation;
