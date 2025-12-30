
export enum DifficultyLevel {
  BEGINNER = '초급',
  INTERMEDIATE = '중급',
  ADVANCED = '고급',
}

export interface QuizQuestion {
  id: string;
  level: DifficultyLevel; // Added difficulty level
  hintCulture: string;
  hintExample: string;
  answer: string;
  explanation?: string; // Optional field for detailed explanation on incorrect answers
}

export enum GameState {
  START = 'start',
  PLAYING = 'playing',
  GAME_OVER = 'game_over',
  COMPLETED = 'completed',
}
