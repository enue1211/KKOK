
import React from 'react';
import Button from './Button';
import { DictionaryEntry, ContextualExample, SimilarExpression, CulturalStory } from '../types';

interface DictionaryDetailScreenProps {
  entry: DictionaryEntry;
  onBackToDictionaryHome: () => void;
}

const DictionaryDetailScreen: React.FC<DictionaryDetailScreenProps> = ({ entry, onBackToDictionaryHome }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-4 animate-fade-in-up w-full max-w-3xl mx-auto">
      <h1 className="text-4xl sm:text-6xl font-extrabold text-blue-700 mb-4 font-korean">
        {entry.word}
        <span className="block text-xl sm:text-3xl font-medium text-gray-600 mt-2">({entry.basicMeaning})</span>
      </h1>
      <p className="text-lg sm:text-xl text-gray-700 mb-6 font-korean">
        난이도: <span className="font-bold text-blue-500">{entry.level}</span>
      </p>

      <div className="w-full bg-white p-6 rounded-xl shadow-lg text-left overflow-y-auto max-h-[70vh] scrollbar-thin scrollbar-thumb-blue-300 scrollbar-track-blue-100">
        <div className="space-y-8">
          {/* Cultural Usage */}
          <div className="p-4 bg-indigo-50 rounded-lg border border-indigo-200">
            <h3 className="text-xl sm:text-2xl font-extrabold text-indigo-700 mb-2 font-korean">
              문화적 사용 상황
            </h3>
            <p className="text-base sm:text-lg text-gray-700 font-korean leading-relaxed">
              {entry.culturalUsage}
            </p>
            <p className="text-base sm:text-lg text-gray-700 mt-3 font-korean">
              <span className="font-bold">언제 주로 쓰이나요?</span> {entry.whenToUse}
            </p>
            <p className="text-base sm:text-lg text-gray-700 mt-1 font-korean">
              <span className="font-bold">누구에게 주로 쓰나요?</span> {entry.whoToUse}
            </p>
          </div>

          {/* Similar Expressions */}
          {entry.similarExpressions && entry.similarExpressions.length > 0 && (
            <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
              <h3 className="text-xl sm:text-2xl font-extrabold text-purple-700 mb-2 font-korean">
                비슷한 표현과 뉘앙스 차이
              </h3>
              <ul className="list-disc list-inside space-y-2">
                {entry.similarExpressions.map((sim, idx) => (
                  <li key={idx} className="text-base sm:text-lg text-gray-700 font-korean">
                    <span className="font-bold">{sim.compareWord}:</span> {sim.nuance}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Contextual Examples */}
          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <h3 className="text-xl sm:text-2xl font-extrabold text-green-700 mb-2 font-korean">
              상황별 예문
            </h3>
            <div className="space-y-4">
              {entry.contextualExamples.map((ex, idx) => (
                <div key={idx} className="p-3 bg-white rounded-md border border-green-100">
                  <p className="text-base sm:text-lg font-bold text-green-800 font-korean">
                    "{ex.context}"
                  </p>
                  <p className="text-base sm:text-lg text-gray-700 font-korean">
                    {ex.sentence}
                  </p>
                  <p className="text-sm sm:text-base text-gray-500 font-korean">
                    ({ex.translation})
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Cautionary Notes */}
          {entry.cautionaryNotes && entry.cautionaryNotes.length > 0 && (
            <div className="p-4 bg-red-50 rounded-lg border border-red-400">
              <h3 className="text-xl sm:text-2xl font-extrabold text-red-700 mb-2 font-korean flex items-center">
                <span className="mr-2 text-red-500">⚠️</span> 금기/주의 설명 (외국인 특화)
              </h3>
              <ul className="list-disc list-inside space-y-2">
                {entry.cautionaryNotes.map((note, idx) => (
                  <li key={idx} className="text-base sm:text-lg text-red-800 font-korean">
                    {note}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Cultural Story */}
          {entry.culturalStory && (
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <h3 className="text-xl sm:text-2xl font-extrabold text-blue-700 mb-2 font-korean">
                문화 스토리: {entry.culturalStory.title}
              </h3>
              {entry.culturalStory.imageUrl && (
                <img
                  src={entry.culturalStory.imageUrl}
                  alt={entry.culturalStory.title}
                  className="w-full h-auto rounded-lg mb-4 object-cover max-h-48"
                  aria-label="Cultural story image"
                />
              )}
              <p className="text-base sm:text-lg text-gray-700 font-korean leading-relaxed">
                {entry.culturalStory.content}
              </p>
            </div>
          )}
        </div>
      </div>

      <Button onClick={onBackToDictionaryHome} className="mt-8">
        단어 목록으로 돌아가기
      </Button>
    </div>
  );
};

export default DictionaryDetailScreen;
