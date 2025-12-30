
import React from 'react';
import Button from './Button';
import { DictionaryEntry } from '../types'; // Import DictionaryEntry

interface WordBankScreenProps {
  wordBank: DictionaryEntry[]; // wordBank now stores DictionaryEntry
  onClearWordBank: () => void;
  onBackToStart: () => void; // General back to start handler
}

const WordBankScreen: React.FC<WordBankScreenProps> = ({ wordBank, onClearWordBank, onBackToStart }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-4 animate-fade-in-up w-full max-w-2xl mx-auto">
      <h1 className="text-4xl sm:text-6xl font-extrabold text-orange-600 mb-4 font-korean">
        오답 단어장
      </h1>
      <p className="text-xl sm:text-2xl text-gray-700 mb-6 font-korean">
        틀렸던 단어들을 여기서 다시 복습해보세요!
      </p>

      {wordBank.length === 0 ? (
        <div className="bg-white p-8 rounded-xl shadow-lg mt-8 w-full">
          <p className="text-2xl font-bold text-gray-600 font-korean">
            아직 오답 단어가 없습니다!
          </p>
          <p className="text-lg text-gray-500 mt-2 font-korean">
            퀴즈를 풀고 틀린 단어를 채워보세요.
          </p>
        </div>
      ) : (
        <div className="w-full mt-8 bg-white p-6 rounded-xl shadow-lg text-left overflow-y-auto max-h-[60vh] scrollbar-thin scrollbar-thumb-indigo-300 scrollbar-track-indigo-100">
          <div className="space-y-8">
            {wordBank.map((entry, index) => ( // Iterate through DictionaryEntry
              <div key={entry.id} className="border-b pb-6 last:border-b-0 last:pb-0">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2 font-korean">
                  {index + 1}. {entry.word} ({entry.level})
                </h3>
                <div className="bg-indigo-50 p-3 rounded-lg mb-2 text-left border border-indigo-200">
                  <p className="text-lg sm:text-xl font-extrabold text-indigo-700 mb-1 font-korean">
                    문화 힌트 (퀴즈용):
                  </p>
                  <p className="text-base sm:text-lg text-gray-700 font-korean">
                    {entry.quizHintCulture}
                  </p>
                </div>
                <div className="bg-purple-50 p-3 rounded-lg mb-4 text-left border border-purple-200">
                  <p className="text-lg sm:text-xl font-extrabold text-purple-700 mb-1 font-korean">
                    예문 힌트 (퀴즈용):
                  </p>
                  <p className="text-base sm:text-lg text-gray-700 font-korean">
                    {entry.quizHintExample}
                  </p>
                </div>
                {entry.quizExplanation && (
                  <div className="mt-3 p-3 bg-red-50 border-l-4 border-red-400 rounded-md font-korean">
                    <p className="text-base sm:text-lg font-bold text-red-800">해설:</p>
                    <p className="text-base sm:text-lg text-red-700 leading-relaxed">
                      {entry.quizExplanation}
                    </p>
                  </div>
                )}
                 <div className="mt-4 p-3 bg-blue-50 border-l-4 border-blue-400 rounded-md font-korean">
                  <p className="text-base sm:text-lg font-bold text-blue-800">기본 뜻:</p>
                  <p className="text-base sm:text-lg text-blue-700 leading-relaxed">
                    {entry.basicMeaning}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {wordBank.length > 0 && (
        <Button onClick={onClearWordBank} className="mt-8 bg-red-500 hover:bg-red-600 animate-pulse">
          단어장 비우기
        </Button>
      )}
      <Button onClick={onBackToStart} className={`mt-4 ${wordBank.length > 0 ? '' : 'mt-8'} `}>
        뒤로 가기
      </Button>
    </div>
  );
};

export default WordBankScreen;
