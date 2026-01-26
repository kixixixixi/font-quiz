"use client"

import { FC } from "react"
import type { FontData, QuizState, QuizQuestion } from "../types"
import { baseStyle, styles } from "../styles/baseStyle"

interface QuizScreenProps {
  state: QuizState
  currentQuestion: QuizQuestion
  sampleText: string
  onSubmit: (font: FontData) => void
  onNext: () => void
  onFinish: () => void
  isFinished: boolean
}

export const QuizScreen: FC<QuizScreenProps> = ({
  state,
  currentQuestion,
  sampleText,
  onSubmit,
  onNext,
  onFinish,
  isFinished,
}) => {
  const progress =
    ((state.currentQuestion + (state.answered ? 1 : 0)) / state.totalQuestions) *
    100

  const getOptionStyle = (option: FontData) => {
    if (!state.answered) return styles.option

    const isCorrectOption = option.name === currentQuestion.correctFont.name
    const isSelected = state.selectedAnswer?.name === option.name

    if (isCorrectOption) return { ...styles.option, ...styles.optionCorrect }
    if (isSelected && !isCorrectOption) return { ...styles.option, ...styles.optionIncorrect }
    return styles.option
  }

  const renderQuestionContent = () => {
    if (state.mode === "name-to-font") {
      return (
        <>
          <p style={styles.questionPrompt}>このフォントはどれ？</p>
          <p style={styles.questionTarget}>{currentQuestion.correctFont.name}</p>
        </>
      )
    } else {
      return (
        <>
          <p style={styles.questionPrompt}>このフォントの名前は？</p>
          <div
            style={{ ...styles.fontDisplay, fontFamily: currentQuestion.correctFont.family }}
          >
            {sampleText}
          </div>
        </>
      )
    }
  }

  const renderOptions = () => {
    if (state.mode === "name-to-font") {
      return (
        <div style={styles.options}>
          {currentQuestion.options.map((option) => (
            <button
              key={option.name}
              onClick={() => onSubmit(option)}
              disabled={state.answered}
              style={
                state.answered
                  ? { ...getOptionStyle(option), ...styles.optionDisabled }
                  : getOptionStyle(option)
              }
            >
              <div
                style={{ ...styles.optionFontPreview, fontFamily: option.family }}
              >
                {sampleText.slice(0, 3)}
              </div>
              {state.answered && (
                <span style={styles.optionIndicator}>
                  {option.name === currentQuestion.correctFont.name
                    ? "○"
                    : state.selectedAnswer?.name === option.name
                      ? "×"
                      : ""}
                </span>
              )}
            </button>
          ))}
        </div>
      )
    } else {
      return (
        <div style={styles.options}>
          {currentQuestion.options.map((option) => (
            <button
              key={option.name}
              onClick={() => onSubmit(option)}
              disabled={state.answered}
              style={
                state.answered
                  ? { ...getOptionStyle(option), ...styles.optionDisabled }
                  : getOptionStyle(option)
              }
            >
              <span style={styles.optionName}>{option.name}</span>
              {state.answered && (
                <span style={styles.optionIndicator}>
                  {option.name === currentQuestion.correctFont.name
                    ? "○"
                    : state.selectedAnswer?.name === option.name
                      ? "×"
                      : ""}
                </span>
              )}
            </button>
          ))}
        </div>
      )
    }
  }

  return (
    <div style={baseStyle}>
      <div style={styles.quizHeader}>
        <span style={styles.quizProgress}>
          問題 {state.currentQuestion + 1} / {state.totalQuestions}
        </span>
        <span style={styles.quizScore}>スコア: {state.score}</span>
      </div>

      <div style={styles.progressBar}>
        <div style={{ ...styles.progressBarFill, width: `${progress}%` }} />
      </div>

      <div style={styles.questionCard}>{renderQuestionContent()}</div>

      {renderOptions()}

      {state.answered && (
        <div style={styles.feedback}>
          <div
            style={
              state.isCorrect
                ? { ...styles.feedbackResult, ...styles.feedbackResultCorrect }
                : { ...styles.feedbackResult, ...styles.feedbackResultIncorrect }
            }
          >
            {state.isCorrect ? "○ 正解！" : "× 不正解"}
          </div>

          <div style={styles.feedbackDescription}>
            <strong style={baseStyle}>{currentQuestion.correctFont.name}</strong>
            <br />
            {currentQuestion.correctFont.description}
          </div>

          <div style={styles.feedbackActions}>
            {isFinished ? (
              <button onClick={onFinish} style={{ ...styles.btn, ...styles.btnBlock }}>
                結果を見る
              </button>
            ) : (
              <button onClick={onNext} style={{ ...styles.btn, ...styles.btnBlock }}>
                次の問題へ
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
