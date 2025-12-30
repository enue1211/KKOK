
import React from 'react';
import Button from './Button';
import { GameState, QuizQuestion } from '../types';

interface AnswerHistoryEntry {
  question: QuizQuestion;
  userAnswer: string;
  isCorrect: boolean;
}

interface GameOverScreenProps {
  score: number;
  onRestartGame: () => void; // Now refers to a general "back to start" or "back to dict home"
  gameState: GameState;
  answerHistory: AnswerHistoryEntry[];
  incorrectQuestions: QuizQuestion[];
  onPracticeIncorrect: () => void;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ score, onRestartGame, gameState, answerHistory, incorrectQuestions, onPracticeIncorrect }) => {
  const isCompleted = gameState === GameState.COMPLETED;
  const title = isCompleted ? '✨ 모든 문제 완료! ✨' : '😭 게임 오버 😭';
  const message = isCompleted ? '수고하셨습니다!' : '하트를 모두 소진했습니다.';

  const hasIncorrectAnswers = incorrectQuestions.length > 0;

  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-4 animate-fade-in-up w-full max-w-2xl mx-auto">
      <h1 className="text-4xl sm:text-6xl font-extrabold text-red-600 mb-4 font-korean">
        {title}
      </h1>
      <p className="text-xl sm:text-3xl text-gray-700 mb-6 font-korean">
        {message}
      </p>
      <div className="text-3xl sm:text-5xl font-bold text-indigo-700 mb-10 font-korean">
        최종 점수: <span className="text-red-500">{score}</span>점
      </div>
      
      {answerHistory.length > 0 && (
        <div className="w-full mt-8 bg-white p-6 rounded-xl shadow-lg text-left overflow-y-auto max-h-[60vh] scrollbar-thin scrollbar-thumb-indigo-300 scrollbar-track-indigo-100">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-6 text-center font-korean border-b-2 pb-4 border-indigo-200">
            퀴즈 결과 요약
          </h2>
          <div className="space-y-8">
            {answerHistory.map((entry, index) => (
              <div key={index} className="border-b pb-6 last:border-b-0 last:pb-0">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2 font-korean">
                  {index + 1}. {entry.question.answer}
                  {entry.isCorrect ? (
                    <span className="ml-3 text-green-600">✅</span>
                  ) : (
                    <span className="ml-3 text-red-600">❌</span>
                  )}
                </h3>
                <div className="bg-indigo-50 p-3 rounded-lg mb-2 text-left border border-indigo-200">
                  <p className="text-lg sm:text-xl font-extrabold text-indigo-700 mb-1 font-korean">
                    문화 힌트:
                  </p>
                  <p className="text-base sm:text-lg text-gray-700 font-korean">
                    {entry.question.hintCulture}
                  </p>
                </div>
                <div className="bg-purple-50 p-3 rounded-lg mb-4 text-left border border-purple-200">
                  <p className="text-lg sm:text-xl font-extrabold text-purple-700 mb-1 font-korean">
                    예문 힌트:
                  </p>
                  <p className="text-base sm:text-lg text-gray-700 font-korean">
                    {entry.question.hintExample}
                  </p>
                </div>
                <p className="text-lg sm:text-xl font-medium text-gray-700 font-korean">
                  <span className="font-bold">내 답변:</span>{' '}
                  <span className={`${entry.isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                    {entry.userAnswer || '(답변 없음)'}
                  </span>
                </p>
                <p className="text-lg sm:text-xl font-medium text-gray-700 font-korean mt-1">
                  <span className="font-bold">정답:</span>{' '}
                  <span className="text-indigo-600">{entry.question.answer}</span>
                </p>
                {!entry.isCorrect && entry.question.explanation && (
                  <div className="mt-3 p-3 bg-red-50 border-l-4 border-red-400 rounded-md font-korean">
                    <p className="text-base sm:text-lg font-bold text-red-800">해설:</p>
                    <p className="text-base sm:text-lg text-red-700 leading-relaxed">
                      {entry.question.explanation}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {hasIncorrectAnswers && (
        <Button onClick={onPracticeIncorrect} className="mt-8 bg-purple-600 hover:bg-purple-700 animate-pulse">
          오답 다시 풀기
        </Button>
      )}
      <Button onClick={onRestartGame} className={`mt-4 ${hasIncorrectAnswers ? '' : 'mt-8'} animate-pulse`}>
        시작 화면으로
      </Button>
    </div>
  );
};

export default GameOverScreen;
