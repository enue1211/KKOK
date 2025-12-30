

export enum DifficultyLevel {
  BEGINNER = '초급',
  INTERMEDIATE = '중급',
  ADVANCED = '고급',
}

export interface ContextualExample {
  context: string; // e.g., "식당에서", "친구와"
  sentence: string;
  translation: string;
}

export interface SimilarExpression {
  compareWord: string; // e.g., "찌개"
  nuance: string;      // e.g., "개인/가정식에 가깝다"
}

export interface CulturalStory {
  title: string;
  content: string; // Markdown or plain text
  imageUrl?: string; // Optional image for the story
}

export interface DictionaryEntry {
  id: string; // Unique ID for dictionary entry (e.g., 'word-seolnal')
  word: string; // The Korean word itself (e.g., '설날')
  level: DifficultyLevel;
  basicMeaning: string;
  culturalUsage: string; // Detailed cultural explanation
  whenToUse: string; // E.g., "새해 첫날 가족이 모일 때"
  whoToUse: string; // E.g., "온 가족"
  similarExpressions?: SimilarExpression[];
  contextualExamples: ContextualExample[];
  cautionaryNotes?: string[];
  culturalStory?: CulturalStory;

  // Fields specifically used for quiz hints
  quizHintCulture: string;
  quizHintExample: string;
  quizExplanation?: string; // Explanation shown if incorrect in quiz
}

// QuizQuestion will be a lightweight object specifically for a quiz round,
// referencing a DictionaryEntry.
export interface QuizQuestion {
  quizInstanceId: string; // Unique ID for this quiz *instance*
  dictionaryEntryId: string; // ID of the DictionaryEntry this quiz is about
  hintCulture: string;
  hintExample: string;
  answer: string; // The correct answer (word)
  explanation?: string; // Explanation if incorrect
  level: DifficultyLevel;
}


export enum GameState {
  START = 'start',
  PLAYING = 'playing',
  GAME_OVER = 'game_over',
  COMPLETED = 'completed',
  WORDBANK = 'wordbank', // New state for the word bank screen
  DICTIONARY_HOME = 'dictionary_home', // New state for the main dictionary browsing screen
  DICTIONARY_DETAIL = 'dictionary_detail', // New state for a single word's detailed dictionary view
}
