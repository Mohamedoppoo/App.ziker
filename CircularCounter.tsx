
import React from 'react';

interface CircularCounterProps {
  progress: number; // 0 to 10
  size?: number;
}

const CircularCounter: React.FC<CircularCounterProps> = ({ progress, size = 280 }) => {
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (progress / 10) * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      {/* Background Circle */}
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#E0E0E0"
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeLinecap="round"
          className="opacity-30"
        />
        {/* Progress Circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#4A7C59"
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-500 ease-out"
        />
      </svg>
      
      {/* Content */}
      <div className="absolute flex flex-col items-center">
        <span className="text-6xl font-light text-[#2D3436]">
          {progress}
        </span>
        <span className="text-sm font-medium text-[#95A5A6] tracking-widest uppercase mt-1">
          of 10
        </span>
      </div>
    </div>
  );
};

export default CircularCounter;
