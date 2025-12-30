
import React from 'react';

interface HeartsDisplayProps {
  hearts: number;
  maxHearts: number;
}

const HeartIcon: React.FC<{ filled: boolean }> = ({ filled }) => (
  <svg
    className={`w-6 h-6 sm:w-8 sm:h-8 ${filled ? 'text-red-500' : 'text-gray-300'}`}
    fill="currentColor"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fillRule="evenodd"
      d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
      clipRule="evenodd"
    ></path>
  </svg>
);

const HeartsDisplay: React.FC<HeartsDisplayProps> = ({ hearts, maxHearts }) => {
  const heartIcons = Array.from({ length: maxHearts }).map((_, index) => (
    <HeartIcon key={index} filled={index < hearts} />
  ));

  return (
    <div className="flex space-x-1 sm:space-x-2">
      {heartIcons}
    </div>
  );
};

export default HeartsDisplay;
