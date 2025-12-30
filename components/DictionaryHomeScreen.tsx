
import React, { useState } from 'react';
import Button from './Button';
import Input from './Input';
import { DictionaryEntry } from '../types';

interface DictionaryHomeScreenProps {
  dictionaryEntries: DictionaryEntry[];
  onSelectEntry: (entry: DictionaryEntry) => void;
  onBackToStart: () => void;
}

const DictionaryHomeScreen: React.FC<DictionaryHomeScreenProps> = ({
  dictionaryEntries,
  onSelectEntry,
  onBackToStart,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEntries = dictionaryEntries.filter(entry =>
    entry.word.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.basicMeaning.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.culturalUsage.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-4 animate-fade-in-up w-full max-w-2xl mx-auto">
      <h1 className="text-4xl sm:text-6xl font-extrabold text-blue-600 mb-4 font-korean">
        단어 탐색
      </h1>
      <p className="text-xl sm:text-2xl text-gray-700 mb-6 font-korean">
        궁금한 한국 문화 단어를 찾아보세요.
      </p>

      <div className="w-full mb-6">
        <Input
          type="text"
          placeholder="단어를 검색하세요 (예: 설날, 인싸)"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="text-center font-korean"
          aria-label="Search dictionary words"
        />
      </div>

      <div className="w-full bg-white p-6 rounded-xl shadow-lg text-left overflow-y-auto max-h-[60vh] scrollbar-thin scrollbar-thumb-blue-300 scrollbar-track-blue-100">
        {filteredEntries.length === 0 ? (
          <p className="text-xl font-bold text-gray-600 font-korean text-center">
            검색 결과가 없습니다.
          </p>
        ) : (
          <div className="space-y-4">
            {filteredEntries.map((entry) => (
              <div
                key={entry.id}
                className="p-4 bg-blue-50 rounded-lg border border-blue-200 cursor-pointer hover:bg-blue-100 transition-colors duration-200"
                onClick={() => onSelectEntry(entry)}
                role="button"
                tabIndex={0}
                aria-label={`View details for ${entry.word}`}
                onKeyPress={(e) => { if (e.key === 'Enter') onSelectEntry(entry); }}
              >
                <h3 className="text-xl sm:text-2xl font-bold text-blue-800 font-korean">
                  {entry.word} <span className="text-gray-600 text-lg">({entry.level})</span>
                </h3>
                <p className="text-base sm:text-lg text-gray-700 mt-1 font-korean">
                  {entry.basicMeaning}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      <Button onClick={onBackToStart} className="mt-8">
        시작 화면으로
      </Button>
    </div>
  );
};

export default DictionaryHomeScreen;
