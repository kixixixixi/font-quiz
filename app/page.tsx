"use client"

import { FC, useState } from "react"
import { useQuiz } from "./hooks/useQuiz"
import { HomeScreen } from "./components/HomeScreen"
import { QuizScreen } from "./components/QuizScreen"
import { ResultScreen } from "./components/ResultScreen"
import type { Difficulty, QuizMode } from "./types"
import { styles } from "./styles/baseStyle"

type Screen = "home" | "quiz" | "result"

const Page: FC = () => {
  const [screen, setScreen] = useState<Screen>("home")
  const {
    state,
    sampleText,
    currentQuestion,
    isFinished,
    result,
    startQuiz,
    submitAnswer,
    nextQuestion,
    resetQuiz,
  } = useQuiz()

  const handleStart = (mode: QuizMode, difficulty: Difficulty) => {
    startQuiz(mode, difficulty)
    setScreen("quiz")
  }

  const handleFinish = () => {
    setScreen("result")
  }

  const handleRetry = () => {
    if (state) {
      startQuiz(state.mode, state.difficulty)
      setScreen("quiz")
    }
  }

  const handleHome = () => {
    resetQuiz()
    setScreen("home")
  }

  if (screen === "home") {
    return (
      <div style={styles.container}>
        <HomeScreen onStart={handleStart} />
      </div>
    )
  }

  if (screen === "quiz" && state && currentQuestion) {
    return (
      <div style={styles.container}>
        <button
          onClick={handleHome}
          style={styles.backLink}
        >
          ← ホームに戻る
        </button>
        <QuizScreen
          state={state}
          currentQuestion={currentQuestion}
          sampleText={sampleText}
          onSubmit={submitAnswer}
          onNext={nextQuestion}
          onFinish={handleFinish}
          isFinished={isFinished}
        />
      </div>
    )
  }

  if (screen === "result" && result) {
    return (
      <div style={styles.container}>
        <ResultScreen result={result} onRetry={handleRetry} onHome={handleHome} />
      </div>
    )
  }

  return null
}

export default Page
