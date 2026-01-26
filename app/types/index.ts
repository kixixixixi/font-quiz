export type Difficulty = "easy" | "normal" | "hard"

export type QuizMode = "name-to-font" | "font-to-name"

export interface FontData {
  name: string
  family: string
  category: string
  difficulty: Difficulty
  description: string
}

export interface FontConfig {
  sampleText: string
  fonts: FontData[]
}

export interface QuizQuestion {
  correctFont: FontData
  options: FontData[]
}

export interface QuizState {
  mode: QuizMode
  difficulty: Difficulty
  currentQuestion: number
  totalQuestions: number
  score: number
  questions: QuizQuestion[]
  answered: boolean
  selectedAnswer: FontData | null
  isCorrect: boolean | null
}

export interface GameResult {
  mode: QuizMode
  difficulty: Difficulty
  score: number
  totalQuestions: number
  date: string
}
