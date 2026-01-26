"use client"

import { useState, useCallback, useMemo } from "react"
import type {
  Difficulty,
  QuizMode,
  FontData,
  QuizQuestion,
  QuizState,
  GameResult,
} from "../types"
import fontConfig from "../data/fonts.json"

const TOTAL_QUESTIONS = 10
const OPTIONS_COUNT = 4

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

function getAvailableFonts(difficulty: Difficulty): FontData[] {
  const fonts = fontConfig.fonts as FontData[]

  switch (difficulty) {
    case "easy":
      return fonts.filter((f) => f.difficulty === "easy")
    case "normal":
      return fonts.filter(
        (f) => f.difficulty === "easy" || f.difficulty === "normal"
      )
    case "hard":
      return fonts
  }
}

function generateQuestions(
  difficulty: Difficulty,
  count: number
): QuizQuestion[] {
  const availableFonts = getAvailableFonts(difficulty)
  const shuffledFonts = shuffleArray(availableFonts)
  const questions: QuizQuestion[] = []

  for (let i = 0; i < count; i++) {
    const correctFont = shuffledFonts[i % shuffledFonts.length]
    const otherFonts = availableFonts.filter((f) => f.name !== correctFont.name)
    const wrongOptions = shuffleArray(otherFonts).slice(0, OPTIONS_COUNT - 1)
    const options = shuffleArray([correctFont, ...wrongOptions])

    questions.push({
      correctFont,
      options,
    })
  }

  return questions
}

export function useQuiz() {
  const [state, setState] = useState<QuizState | null>(null)

  const sampleText = fontConfig.sampleText

  const startQuiz = useCallback((mode: QuizMode, difficulty: Difficulty) => {
    const questions = generateQuestions(difficulty, TOTAL_QUESTIONS)

    setState({
      mode,
      difficulty,
      currentQuestion: 0,
      totalQuestions: TOTAL_QUESTIONS,
      score: 0,
      questions,
      answered: false,
      selectedAnswer: null,
      isCorrect: null,
    })
  }, [])

  const submitAnswer = useCallback((selected: FontData) => {
    setState((prev) => {
      if (!prev || prev.answered) return prev

      const currentQ = prev.questions[prev.currentQuestion]
      const isCorrect = selected.name === currentQ.correctFont.name

      return {
        ...prev,
        answered: true,
        selectedAnswer: selected,
        isCorrect,
        score: isCorrect ? prev.score + 1 : prev.score,
      }
    })
  }, [])

  const nextQuestion = useCallback(() => {
    setState((prev) => {
      if (!prev) return prev

      return {
        ...prev,
        currentQuestion: prev.currentQuestion + 1,
        answered: false,
        selectedAnswer: null,
        isCorrect: null,
      }
    })
  }, [])

  const resetQuiz = useCallback(() => {
    setState(null)
  }, [])

  const currentQuestion = useMemo(() => {
    if (!state) return null
    return state.questions[state.currentQuestion]
  }, [state])

  const isFinished = useMemo(() => {
    if (!state) return false
    return state.answered && state.currentQuestion === state.totalQuestions - 1
  }, [state])

  const result: GameResult | null = useMemo(() => {
    if (!state || !isFinished) return null

    return {
      mode: state.mode,
      difficulty: state.difficulty,
      score: state.score,
      totalQuestions: state.totalQuestions,
      date: new Date().toISOString(),
    }
  }, [state, isFinished])

  return {
    state,
    sampleText,
    currentQuestion,
    isFinished,
    result,
    startQuiz,
    submitAnswer,
    nextQuestion,
    resetQuiz,
  }
}
