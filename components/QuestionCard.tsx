
import React, { useState, useEffect, useRef } from 'react';
import { QuizQuestion } from '../types';
import Input from './Input';
import Button from './Button';
import Timer from './Timer';
import { QUIZ_DURATION_SECONDS } from '../constants';

interface QuestionCardProps {
  question: QuizQuestion;
  onAnswer: (isCorrect: boolean, userAnswer: string) => void; // Updated to pass userAnswer
  onTimeout: () => void;
  questionKey: number; // Used to reset timer and input
  isPaused: boolean; // New prop for pause state
}

const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  onAnswer,
  onTimeout,
  questionKey,
  isPaused, // Destructure new prop
}) => {
  const [inputValue, setInputValue] = useState<string>('');
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Reset state for new question
    setInputValue('');
    setFeedback(null);
    setIsSubmitted(false);
    if (!isPaused) { // Only focus if not paused
      inputRef.current?.focus();
    }
  }, [questionKey, isPaused]); // Add isPaused to dependency array to re-evaluate focus

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (isSubmitted || isPaused) return; // Prevent submission if already submitted or paused

    setIsSubmitted(true);
    const trimmedAnswer = inputValue.trim().toLowerCase();
    const correctAnswer = question.answer.toLowerCase();

    if (trimmedAnswer === correctAnswer) {
      setFeedback('correct');
      onAnswer(true, inputValue); // Pass inputValue
    } else {
      setFeedback('incorrect');
      onAnswer(false, inputValue); // Pass inputValue
    }
  };

  const handleTimerTimeout = () => {
    if (isSubmitted || isPaused) return; // Prevent multiple calls if already submitted or paused
    setIsSubmitted(true);
    setFeedback('incorrect');
    onTimeout();
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg w-full max-w-lg mx-auto flex flex-col items-center space-y-6 animate-fade-in-up">
      <div className="text-center w-full">
        <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 font-korean">
          단어를 맞춰보세요!
        </h3>
        
        {/* Culture Hint Section */}
        <div className="bg-indigo-50 p-4 rounded-lg mb-4 text-left border border-indigo-200">
          <p className="text-xl sm:text-2xl font-extrabold text-indigo-700 mb-2 font-korean">
            문화 힌트
          </p>
          <p className="text-lg sm:text-xl text-gray-700 font-korean">
            {question.hintCulture}
          </p>
        </div>

        {/* Example Hint Section */}
        <div className="bg-purple-50 p-4 rounded-lg mb-6 text-left border border-purple-200">
          <p className="text-xl sm:text-2xl font-extrabold text-purple-700 mb-2 font-korean">
            예문 힌트
          </p>
          <p className="text-lg sm:text-xl text-gray-700 font-korean">
            {question.hintExample}
          </p>
        </div>
      </div>

      <div className="w-full">
        <Timer
          key={questionKey} // Resets timer when questionKey changes
          initialSeconds={QUIZ_DURATION_SECONDS}
          onTimeout={handleTimerTimeout}
          isPaused={isSubmitted || isPaused} // Pause timer if submitted OR game is paused
        />
      </div>

      <form onSubmit={handleSubmit} className="w-full flex flex-col space-y-4">
        <Input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="정답을 입력하세요"
          disabled={isSubmitted || isPaused} // Disable if submitted OR game is paused
          aria-label="Enter your answer"
          className="text-center font-korean"
        />
        <Button type="submit" disabled={isSubmitted || isPaused || inputValue.trim() === ''}>
          정답 제출
        </Button>
      </form>

      {feedback && (
        <div
          className={`
            mt-4 p-3 rounded-lg font-bold text-white text-center text-xl sm:text-2xl
            ${feedback === 'correct' ? 'bg-green-500' : 'bg-red-500'}
            animate-pop-in
          `}
        >
          {feedback === 'correct' ? (
            '✅ 정답입니다!'
          ) : (
            <>
              ❌ 틀렸습니다! 정답: {question.answer}
              {question.explanation && (
                <p className="mt-2 text-base sm:text-lg font-medium font-korean leading-relaxed">
                  <span className="font-bold">해설:</span> {question.explanation}
                </p>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default QuestionCard;
