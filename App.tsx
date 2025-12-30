
import React, { useState, useEffect, useCallback } from 'react';
import StartScreen from './components/StartScreen';
import QuestionCard from './components/QuestionCard';
import GameOverScreen from './components/GameOverScreen';
import HeartsDisplay from './components/HeartsDisplay';
import ScoreDisplay from './components/ScoreDisplay';
import Button from './components/Button';
import WordBankScreen from './components/WordBankScreen';
import DictionaryHomeScreen from './components/DictionaryHomeScreen'; // New import
import DictionaryDetailScreen from './components/DictionaryDetailScreen'; // New import
import { GameState, QuizQuestion, DictionaryEntry, DifficultyLevel } from './types';
import {
  INITIAL_HEARTS,
  CORRECT_ANSWER_POINTS,
  COMBO_BONUS_POINTS,
  COMBO_THRESHOLD,
  DICTIONARY_ENTRIES, // Use DICTIONARY_ENTRIES as the master source
} from './constants';
import { shuffleArray } from './utils/shuffle';
import { saveToLocalStorage, loadFromLocalStorage } from './utils/localStorage';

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
    .animate-bounce-in {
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
    .animate-bounce-in-scale { /* Renamed to avoid conflict if any */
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

const WORDBANK_STORAGE_KEY = 'kkoK_word_bank';
const DAILY_WORD_STORAGE_KEY = 'kkoK_daily_word_date'; // For daily word persistence

// Helper to get a consistent daily word
const getDailyWord = (): DictionaryEntry => {
  const today = new Date().toDateString();
  const storedDailyWordData = loadFromLocalStorage(DAILY_WORD_STORAGE_KEY, { date: '', wordId: '' });

  let dailyWordEntry: DictionaryEntry;
  if (storedDailyWordData.date === today && storedDailyWordData.wordId) {
    dailyWordEntry = DICTIONARY_ENTRIES.find(entry => entry.id === storedDailyWordData.wordId) || DICTIONARY_ENTRIES[0];
  } else {
    // Select a new daily word randomly
    dailyWordEntry = shuffleArray(DICTIONARY_ENTRIES)[0];
    saveToLocalStorage(DAILY_WORD_STORAGE_KEY, { date: today, wordId: dailyWordEntry.id });
  }
  return dailyWordEntry;
};


const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.START);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [combo, setCombo] = useState<number>(0);
  const [hearts, setHearts] = useState<number>(INITIAL_HEARTS);
  const [currentQuestionKey, setCurrentQuestionKey] = useState<number>(0);
  const [isGamePaused, setIsGamePaused] = useState<boolean>(false);
  const [selectedLevel, setSelectedLevel] = useState<DifficultyLevel | null>(null);
  const [levelQuestions, setLevelQuestions] = useState<QuizQuestion[]>([]);
  const [answerHistory, setAnswerHistory] = useState<AnswerHistoryEntry[]>([]);
  const [incorrectQuestionsForPractice, setIncorrectQuestionsForPractice] = useState<QuizQuestion[]>([]);
  const [wordBank, setWordBank] = useState<DictionaryEntry[]>(() =>
    loadFromLocalStorage<DictionaryEntry[]>(WORDBANK_STORAGE_KEY, [])
  );
  const [dailyWord, setDailyWord] = useState<DictionaryEntry | null>(null); // New state for daily word
  const [selectedDictionaryEntry, setSelectedDictionaryEntry] = useState<DictionaryEntry | null>(null); // For dictionary detail view

  // Initialize daily word on app load
  useEffect(() => {
    setDailyWord(getDailyWord());
  }, []);

  // Effect to save wordBank to localStorage whenever it changes
  useEffect(() => {
    saveToLocalStorage(WORDBANK_STORAGE_KEY, wordBank);
  }, [wordBank]);

  const convertEntryToQuizQuestion = useCallback((entry: DictionaryEntry): QuizQuestion => {
    return {
      quizInstanceId: `${entry.id}-${Date.now()}-${Math.random()}`,
      dictionaryEntryId: entry.id,
      hintCulture: entry.quizHintCulture,
      hintExample: entry.quizHintExample,
      answer: entry.word,
      explanation: entry.quizExplanation,
      level: entry.level,
    };
  }, []);

  const addToWordBank = useCallback((dictionaryEntry: DictionaryEntry) => {
    setWordBank((prevWordBank) => {
      if (!prevWordBank.some((wbEntry) => wbEntry.id === dictionaryEntry.id)) {
        return [...prevWordBank, dictionaryEntry];
      }
      return prevWordBank;
    });
  }, []);

  const clearWordBank = useCallback(() => {
    setWordBank([]);
  }, []);

  const resetGame = useCallback((level: DifficultyLevel | null = null, questionsToUse?: QuizQuestion[]) => {
    setGameState(GameState.PLAYING);
    setCurrentQuestionIndex(0);
    setScore(0);
    setCombo(0);
    setHearts(INITIAL_HEARTS);
    setCurrentQuestionKey((prev) => prev + 1);
    setIsGamePaused(false);
    setAnswerHistory([]);
    setIncorrectQuestionsForPractice([]);

    if (questionsToUse) {
      setLevelQuestions(questionsToUse);
      setSelectedLevel(null); // Practice mode, so no specific level
    } else {
      const levelToUse = level || selectedLevel;
      if (levelToUse) {
        setSelectedLevel(levelToUse);
        const filteredEntries = DICTIONARY_ENTRIES.filter(entry => entry.level === levelToUse);
        const quizQuestions = shuffleArray(filteredEntries).map(convertEntryToQuizQuestion);
        setLevelQuestions(quizQuestions);
      } else {
        setGameState(GameState.START);
        setSelectedLevel(null);
        setLevelQuestions([]);
      }
    }
  }, [selectedLevel, convertEntryToQuizQuestion]);

  useEffect(() => {
    if (gameState === GameState.PLAYING) {
      if (hearts <= 0) {
        setGameState(GameState.GAME_OVER);
        setIsGamePaused(false);
        const uniqueIncorrectQuestions = Array.from(
          new Set(
            answerHistory
              .filter(entry => !entry.isCorrect)
              .map(entry => entry.question)
          )
        );
        setIncorrectQuestionsForPractice(shuffleArray(uniqueIncorrectQuestions));
      } else if (currentQuestionIndex >= levelQuestions.length && levelQuestions.length > 0) {
        setGameState(GameState.COMPLETED);
        setIsGamePaused(false);
        const uniqueIncorrectQuestions = Array.from(
          new Set(
            answerHistory
              .filter(entry => !entry.isCorrect)
              .map(entry => entry.question)
          )
        );
        setIncorrectQuestionsForPractice(shuffleArray(uniqueIncorrectQuestions));
      } else if (levelQuestions.length === 0 && currentQuestionIndex === 0) {
        // Handle case where no questions are available for the selected level (e.g., bug or empty data)
        setGameState(GameState.START);
      }
    }
  }, [hearts, currentQuestionIndex, gameState, levelQuestions.length, answerHistory]);

  const handleAnswer = useCallback((isCorrect: boolean, userAnswer: string) => {
    if (isGamePaused) return;

    const currentQuizQuestion = levelQuestions[currentQuestionIndex];
    if (currentQuizQuestion) {
      setAnswerHistory((prevHistory) => [
        ...prevHistory,
        { question: currentQuizQuestion, userAnswer, isCorrect },
      ]);
      if (!isCorrect) {
        const correspondingEntry = DICTIONARY_ENTRIES.find(entry => entry.id === currentQuizQuestion.dictionaryEntryId);
        if (correspondingEntry) {
          addToWordBank(correspondingEntry); // Add DictionaryEntry to persistent word bank
        }
      }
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

    setTimeout(() => {
      setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
      setCurrentQuestionKey((prev) => prev + 1);
    }, 1500);
  }, [combo, isGamePaused, currentQuestionIndex, levelQuestions, addToWordBank]);

  const handleTimeout = useCallback(() => {
    if (isGamePaused) return;

    const currentQuizQuestion = levelQuestions[currentQuestionIndex];
    if (currentQuizQuestion) {
      setAnswerHistory((prevHistory) => [
        ...prevHistory,
        { question: currentQuizQuestion, userAnswer: '(시간 초과)', isCorrect: false },
      ]);
      const correspondingEntry = DICTIONARY_ENTRIES.find(entry => entry.id === currentQuizQuestion.dictionaryEntryId);
      if (correspondingEntry) {
        addToWordBank(correspondingEntry); // Add DictionaryEntry to persistent word bank if incorrect (timeout)
      }
    }

    setHearts((prevHearts) => prevHearts - 1);
    setCombo(0);
    setTimeout(() => {
      setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
      setCurrentQuestionKey((prev) => prev + 1);
    }, 1500);
  }, [isGamePaused, currentQuestionIndex, levelQuestions, addToWordBank]);

  const handleStartGame = useCallback((level: DifficultyLevel) => {
    setSelectedLevel(level);
    resetGame(level);
  }, [resetGame]);

  const handleStartDailyQuiz = useCallback(() => {
    if (dailyWord) {
      resetGame(null, [convertEntryToQuizQuestion(dailyWord)]);
    } else {
      console.error("Daily word not loaded yet.");
      // Optionally transition to start screen or show an error
      setGameState(GameState.START);
    }
  }, [dailyWord, resetGame, convertEntryToQuizQuestion]);

  const handlePracticeIncorrectGame = useCallback(() => {
    resetGame(null, incorrectQuestionsForPractice);
  }, [incorrectQuestionsForPractice, resetGame]);

  const handleOpenWordBank = useCallback(() => {
    setGameState(GameState.WORDBANK);
  }, []);

  const handleOpenDictionaryHome = useCallback(() => {
    setGameState(GameState.DICTIONARY_HOME);
  }, []);

  const handleSelectDictionaryEntry = useCallback((entry: DictionaryEntry) => {
    setSelectedDictionaryEntry(entry);
    setGameState(GameState.DICTIONARY_DETAIL);
  }, []);

  const handleBackToDictionaryHome = useCallback(() => {
    setSelectedDictionaryEntry(null);
    setGameState(GameState.DICTIONARY_HOME);
  }, []);

  const handleBackToStart = useCallback(() => {
    setGameState(GameState.START);
    setSelectedDictionaryEntry(null); // Clear any selected entry
    // Refresh daily word in case it's a new day
    setDailyWord(getDailyWord());
  }, []);


  const renderGameContent = () => {
    if (gameState === GameState.START) {
      return (
        <StartScreen
          onStartGame={handleStartGame}
          onOpenWordBank={handleOpenWordBank}
          onOpenDictionaryHome={handleOpenDictionaryHome} // Pass new handler
          onStartDailyQuiz={handleStartDailyQuiz} // Pass new handler
          dailyWord={dailyWord} // Pass daily word
        />
      );
    } else if (gameState === GameState.PLAYING) {
      const currentQuestion = levelQuestions[currentQuestionIndex];
      if (!currentQuestion) {
        // This should theoretically be caught by the useEffect above, but as a fallback
        return <GameOverScreen 
                 score={score} 
                 onRestartGame={handleBackToStart}
                 gameState={GameState.COMPLETED} 
                 answerHistory={answerHistory}
                 incorrectQuestions={incorrectQuestionsForPractice}
                 onPracticeIncorrect={handlePracticeIncorrectGame}
               />;
      }
      return (
        <QuestionCard
          key={currentQuestion.quizInstanceId + '-' + currentQuestionKey}
          question={currentQuestion}
          onAnswer={handleAnswer}
          onTimeout={handleTimeout}
          questionKey={currentQuestionKey}
          isPaused={isGamePaused}
        />
      );
    } else if (gameState === GameState.GAME_OVER || gameState === GameState.COMPLETED) {
      return <GameOverScreen 
               score={score} 
               onRestartGame={handleBackToStart}
               gameState={gameState} 
               answerHistory={answerHistory} 
               incorrectQuestions={incorrectQuestionsForPractice}
               onPracticeIncorrect={handlePracticeIncorrectGame}
             />;
    } else if (gameState === GameState.WORDBANK) {
      return <WordBankScreen 
               wordBank={wordBank} 
               onClearWordBank={clearWordBank} 
               onBackToStart={handleBackToStart} 
             />;
    } else if (gameState === GameState.DICTIONARY_HOME) {
      return <DictionaryHomeScreen
               dictionaryEntries={DICTIONARY_ENTRIES} // Pass all entries
               onSelectEntry={handleSelectDictionaryEntry}
               onBackToStart={handleBackToStart}
             />;
    } else if (gameState === GameState.DICTIONARY_DETAIL && selectedDictionaryEntry) {
      return <DictionaryDetailScreen
               entry={selectedDictionaryEntry}
               onBackToDictionaryHome={handleBackToDictionaryHome}
             />;
    }
    // Fallback for unhandled states or missing dailyWord/selectedDictionaryEntry
    return (
      <div className="text-center text-gray-700 text-2xl font-korean">
        <p>오류가 발생했습니다. 잠시 후 다시 시도해주세요.</p>
        <Button onClick={handleBackToStart} className="mt-8">시작 화면으로</Button>
      </div>
    );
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
