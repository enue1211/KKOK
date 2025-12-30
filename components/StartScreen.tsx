
import React from 'react';
import Button from './Button';
import { DifficultyLevel } from '../types';

interface StartScreenProps {
  onStartGame: (level: DifficultyLevel) => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStartGame }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-4">
      <h1 className="text-5xl sm:text-7xl font-extrabold text-indigo-700 mb-6 animate-bounce-in font-korean">
        KKOK
      </h1>
      <p className="text-2xl sm:text-3xl text-gray-700 mb-10 font-korean">
        문화 기반 한국어 학습 퀴즈!
      </p>
      <div className="flex flex-col space-y-4">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4 font-korean">
          난이도를 선택하세요
        </h2>
        <Button onClick={() => onStartGame(DifficultyLevel.BEGINNER)} className="animate-pulse">
          초급
        </Button>
        <Button onClick={() => onStartGame(DifficultyLevel.INTERMEDIATE)} className="animate-pulse">
          중급
        </Button>
        <Button onClick={() => onStartGame(DifficultyLevel.ADVANCED)} className="animate-pulse">
          고급
        </Button>
      </div>
    </div>
  );
};

export default StartScreen;
