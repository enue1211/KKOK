
import React from 'react';

interface ScoreDisplayProps {
  score: number;
  combo: number;
}

const ScoreDisplay: React.FC<ScoreDisplayProps> = ({ score, combo }) => {
  return (
    <div className="flex flex-col items-center">
      <div className="text-xl sm:text-2xl font-bold text-gray-700">
        Score: <span className="text-indigo-600">{score}</span>
      </div>
      {combo > 0 && (
        <div className="text-sm sm:text-lg font-semibold text-green-600">
          Combo: <span className="text-green-700">{combo}</span>🔥
        </div>
      )}
    </div>
  );
};

export default ScoreDisplay;
