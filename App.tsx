
import React, { useState, useEffect, useCallback } from 'react';
import StartScreen from './components/StartScreen';
import QuestionCard from './components/QuestionCard';
import GameOverScreen from './components/GameOverScreen';
import HeartsDisplay from './components/HeartsDisplay';
import ScoreDisplay from './components/ScoreDisplay';
import Button from './components/Button';
import { GameState, QuizQuestion, DifficultyLevel } from './types';
import {
  INITIAL_HEARTS,
  CORRECT_ANSWER_POINTS,
  COMBO_BONUS_POINTS,
  COMBO_THRESHOLD,
  QUESTIONS,
} from './constants';
import { shuffleArray } from './utils/shuffle'; // Import shuffle utility

// This is a placeholder for custom fonts or global styles if not using Tailwind's default.
// For this challenge, we'll simulate a Korean font by applying a generic font family.
const injectGlobalStyles = () => {
  const style = document.createElement('style');
  style.innerHTML = `
    @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;700;900&display=swap');
    body {
      font-family: 'Noto Sans KR', sans-serif;
    }
    .font-korean {
      font-family: 'Noto Sans KR', sans-serif;
    }
    @keyframes fadeInOut {
      0%, 100% { opacity: 0; }
      50% { opacity: 1; }
    }
    .animate-fade-in-out {
      animation: fadeInOut 2s infinite;
    }
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in-up {
      animation: fadeInUp 0.5s ease-out forwards;
    }
    @keyframes bounceIn {
      0%, 20%, 40%, 60%, 80%, 100% {
        transition-timing-function: cubic-bezier(0.215, 0.610, 0.355, 1.000);
      }
      0% {
        opacity: 0;
        transform: scale3d(0.3, 0.3, 0.3);
      }
      20% {
        transform: scale3d(1.1, 1.1, 1.1);
      }
      40% {
        transform: scale3d(0.9, 0.9, 0.9);
      }
      60% {
        opacity: 1;
        transform: scale3d(1.03, 1.03, 1.03);
      }
      80% {
        transform: scale3d(0.97, 0.97, 0.97);
      }
      100% {
        opacity: 1;
        transform: scale3d(1, 1, 1);
      }
    }
    .animate-bounce-in {
      animation: bounceIn 1s;
    }
    @keyframes popIn {
      0% { transform: scale(0.5); opacity: 0; }
      70% { transform: scale(1.1); opacity: 1; }
      100% { transform: scale(1); }
    }
    .animate-pop-in {
      animation: popIn 0.3s ease-out forwards;
    }
  `;
  document.head.appendChild(style);
};

injectGlobalStyles();

interface AnswerHistoryEntry {
  question: QuizQuestion;
  userAnswer: string;
  isCorrect: boolean;
}

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.START);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [combo, setCombo] = useState<number>(0);
  const [hearts, setHearts] = useState<number>(INITIAL_HEARTS);
  const [currentQuestionKey, setCurrentQuestionKey] = useState<number>(0); // Used to force QuestionCard/Timer reset
  const [isGamePaused, setIsGamePaused] = useState<boolean>(false);
  const [selectedLevel, setSelectedLevel] = useState<DifficultyLevel | null>(null); // New state for selected level
  const [levelQuestions, setLevelQuestions] = useState<QuizQuestion[]>([]); // New state for level-specific questions
  const [answerHistory, setAnswerHistory] = useState<AnswerHistoryEntry[]>([]); // New state for answer history

  const resetGame = useCallback((level: DifficultyLevel | null = null) => {
    setGameState(GameState.PLAYING);
    setCurrentQuestionIndex(0);
    setScore(0);
    setCombo(0);
    setHearts(INITIAL_HEARTS);
    setCurrentQuestionKey((prev) => prev + 1);
    setIsGamePaused(false);
    setAnswerHistory([]); // Clear history on reset

    const levelToUse = level || selectedLevel; // Use passed level or current selected level
    if (levelToUse) {
      setSelectedLevel(levelToUse);
      const filteredQuestions = QUESTIONS.filter(q => q.level === levelToUse);
      setLevelQuestions(shuffleArray(filteredQuestions));
    } else {
      // If no level is selected (e.g., first start), default to beginner or go back to start screen
      setGameState(GameState.START);
      setSelectedLevel(null);
      setLevelQuestions([]);
    }
  }, [selectedLevel]); // Added selectedLevel to dependencies

  useEffect(() => {
    if (gameState === GameState.PLAYING) {
      if (hearts <= 0) {
        setGameState(GameState.GAME_OVER);
        setIsGamePaused(false);
      } else if (currentQuestionIndex >= levelQuestions.length) { // Use levelQuestions length
        setGameState(GameState.COMPLETED);
        setIsGamePaused(false);
      }
    }
  }, [hearts, currentQuestionIndex, gameState, levelQuestions.length]);

  const handleAnswer = useCallback((isCorrect: boolean, userAnswer: string) => {
    if (isGamePaused) return;

    const currentQuestion = levelQuestions[currentQuestionIndex];
    if (currentQuestion) {
      setAnswerHistory((prevHistory) => [
        ...prevHistory,
        { question: currentQuestion, userAnswer, isCorrect },
      ]);
    }

    if (isCorrect) {
      setScore((prevScore) => {
        let newScore = prevScore + CORRECT_ANSWER_POINTS;
        if (combo + 1 >= COMBO_THRESHOLD) {
          newScore += COMBO_BONUS_POINTS;
        }
        return newScore;
      });
      setCombo((prevCombo) => prevCombo + 1);
    } else {
      setHearts((prevHearts) => prevHearts - 1);
      setCombo(0);
    }

    // Advance to next question after a short delay for feedback
    setTimeout(() => {
      setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
      setCurrentQuestionKey((prev) => prev + 1);
    }, 1500);
  }, [combo, isGamePaused, currentQuestionIndex, levelQuestions]);

  const handleTimeout = useCallback(() => {
    if (isGamePaused) return;

    const currentQuestion = levelQuestions[currentQuestionIndex];
    if (currentQuestion) {
      setAnswerHistory((prevHistory) => [
        ...prevHistory,
        { question: currentQuestion, userAnswer: '(시간 초과)', isCorrect: false },
      ]);
    }

    setHearts((prevHearts) => prevHearts - 1);
    setCombo(0);
    setTimeout(() => {
      setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
      setCurrentQuestionKey((prev) => prev + 1);
    }, 1500);
  }, [isGamePaused, currentQuestionIndex, levelQuestions]);

  const handleStartGame = useCallback((level: DifficultyLevel) => {
    setSelectedLevel(level);
    resetGame(level); // Pass the selected level to resetGame
  }, [resetGame]);


  const renderGameContent = () => {
    if (gameState === GameState.START) {
      return <StartScreen onStartGame={handleStartGame} />;
    } else if (gameState === GameState.PLAYING) {
      const currentQuestion = levelQuestions[currentQuestionIndex]; // Use levelQuestions
      if (!currentQuestion) {
        // This should theoretically be caught by the useEffect above, but as a fallback
        return <GameOverScreen score={score} onRestartGame={() => setGameState(GameState.START)} gameState={GameState.COMPLETED} answerHistory={answerHistory} />;
      }
      return (
        <QuestionCard
          key={currentQuestion.id + '-' + currentQuestionKey}
          question={currentQuestion}
          onAnswer={handleAnswer}
          onTimeout={handleTimeout}
          questionKey={currentQuestionKey}
          isPaused={isGamePaused}
        />
      );
    } else if (gameState === GameState.GAME_OVER || gameState === GameState.COMPLETED) {
      return <GameOverScreen score={score} onRestartGame={() => setGameState(GameState.START)} gameState={gameState} answerHistory={answerHistory} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-purple-200 flex flex-col items-center justify-center py-8 px-4 relative overflow-hidden">
      {(gameState === GameState.PLAYING || gameState === GameState.GAME_OVER || gameState === GameState.COMPLETED) && (
        <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex items-center space-x-4 z-10">
          <HeartsDisplay hearts={hearts} maxHearts={INITIAL_HEARTS} />
          <ScoreDisplay score={score} combo={combo} />
        </div>
      )}

      {gameState === GameState.PLAYING && (
        <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10">
          <Button onClick={() => setIsGamePaused((prev) => !prev)} className="px-4 py-2 text-base sm:text-lg">
            {isGamePaused ? '재개' : '일시정지'}
          </Button>
        </div>
      )}

      <main className="flex-grow flex items-center justify-center w-full z-0">
        {renderGameContent()}
      </main>

      {/* Pause Overlay */}
      {isGamePaused && (
        <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 animate-fade-in-up">
          <div className="text-white text-center p-8 rounded-lg shadow-2xl bg-indigo-800 bg-opacity-90">
            <h2 className="text-5xl font-extrabold mb-4 font-korean">게임 일시정지</h2>
            <p className="text-2xl mb-8 font-korean">잠시 쉬어가세요!</p>
            <Button onClick={() => setIsGamePaused(false)} className="px-8 py-4 text-xl">
              재개
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
