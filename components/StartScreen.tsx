
import React from 'react';
import Button from './Button';
import { DifficultyLevel, DictionaryEntry } from '../types';

interface StartScreenProps {
  onStartGame: (level: DifficultyLevel) => void;
  onOpenWordBank: () => void;
  onOpenDictionaryHome: () => void; // New prop
  onStartDailyQuiz: () => void; // New prop
  dailyWord: DictionaryEntry | null; // New prop
}

const StartScreen: React.FC<StartScreenProps> = ({
  onStartGame,
  onOpenWordBank,
  onOpenDictionaryHome,
  onStartDailyQuiz,
  dailyWord,
}) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-4 animate-fade-in-up w-full max-w-2xl mx-auto">
      <h1 className="text-5xl sm:text-7xl font-extrabold text-indigo-700 mb-2 animate-bounce-in-scale font-korean">
        KKOK
      </h1>
      <p className="text-xl sm:text-2xl font-medium text-gray-600 mb-6 font-korean">
        Korean Knowledge OK
      </p>
      <p className="text-2xl sm:text-3xl text-gray-700 mb-10 font-korean">
        문화 기반 한국어 학습 퀴즈 & 사전!
      </p>

      {dailyWord && (
        <div className="w-full bg-yellow-50 p-6 rounded-xl shadow-md mb-8 border border-yellow-200 animate-pop-in">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-yellow-800 mb-3 font-korean">
            ✨ 오늘의 문화 단어 ✨
          </h2>
          <p className="text-3xl sm:text-4xl font-black text-indigo-700 mb-2 font-korean">
            {dailyWord.word}
          </p>
          <p className="text-lg sm:text-xl text-gray-700 font-korean mb-4">
            {dailyWord.quizHintCulture}
          </p>
          <Button onClick={onStartDailyQuiz} className="bg-green-600 hover:bg-green-700 animate-pulse">
            오늘의 단어로 퀴즈 도전하기
          </Button>
        </div>
      )}

      <div className="flex flex-col space-y-4 w-full">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4 font-korean">
          퀴즈 도전
        </h2>
        <Button onClick={() => onStartGame(DifficultyLevel.BEGINNER)} className="animate-pulse">
          초급 퀴즈
        </Button>
        <Button onClick={() => onStartGame(DifficultyLevel.INTERMEDIATE)} className="animate-pulse">
          중급 퀴즈
        </Button>
        <Button onClick={() => onStartGame(DifficultyLevel.ADVANCED)} className="animate-pulse">
          고급 퀴즈
        </Button>
        
        <div className="pt-6 border-t-2 border-gray-200 mt-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4 font-korean">
            학습 도구
          </h2>
          <Button onClick={onOpenDictionaryHome} className="bg-blue-600 hover:bg-blue-700 animate-pulse mb-4">
            단어 탐색 (전체 사전 보기)
          </Button>
          <Button onClick={onOpenWordBank} className="bg-orange-500 hover:bg-orange-600 animate-pulse">
            오답 단어장
          </Button>
        </div>
      </div>
    </div>
  );
};

export default StartScreen;
