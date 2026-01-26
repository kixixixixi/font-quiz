"use client"

import { FC, useState } from "react"
import type { Difficulty, QuizMode } from "../types"
import { styles } from "../styles/baseStyle"

interface HomeScreenProps {
  onStart: (mode: QuizMode, difficulty: Difficulty) => void
}

const modes: { id: QuizMode; title: string; description: string }[] = [
  {
    id: "name-to-font",
    title: "フォント名 → 表示を選ぶ",
    description: "フォント名を見て、正しい表示を4択から選びます",
  },
  {
    id: "font-to-name",
    title: "フォント表示 → 名前を選ぶ",
    description: "フォントの表示を見て、正しい名前を4択から選びます",
  },
]

const difficulties: { id: Difficulty; label: string }[] = [
  { id: "easy", label: "Easy" },
  { id: "normal", label: "Normal" },
  { id: "hard", label: "Hard" },
]

export const HomeScreen: FC<HomeScreenProps> = ({ onStart }) => {
  const [selectedMode, setSelectedMode] = useState<QuizMode>("name-to-font")
  const [selectedDifficulty, setSelectedDifficulty] =
    useState<Difficulty>("normal")

  const handleStart = () => {
    onStart(selectedMode, selectedDifficulty)
  }

  return (
    <div style={styles.home}>
      <h2 style={styles.homeTitle}>Font Quiz</h2>
      <p style={styles.homeSubtitle}>
        フォントの知識をテストしよう
      </p>

      <div style={{ ...styles.card, marginBottom: "1.5rem" }}>
        <h3 style={styles.cardTitle}>モードを選択</h3>
        <div style={styles.modeSelect}>
          {modes.map((mode) => (
            <button
              key={mode.id}
              onClick={() => setSelectedMode(mode.id)}
              style={
                selectedMode === mode.id
                  ? { ...styles.modeCard, ...styles.modeCardSelected }
                  : styles.modeCard
              }
            >
              <h3 style={styles.modeCardTitle}>{mode.title}</h3>
              <p style={styles.modeCardDescription}>{mode.description}</p>
            </button>
          ))}
        </div>
      </div>

      <div style={{ ...styles.card, marginBottom: "1.5rem" }}>
        <h3 style={styles.cardTitle}>難易度を選択</h3>
        <div style={styles.difficultySelect}>
          {difficulties.map((diff) => (
            <button
              key={diff.id}
              onClick={() => setSelectedDifficulty(diff.id)}
              style={
                selectedDifficulty === diff.id
                  ? { ...styles.difficultyBtn, ...styles.difficultyBtnSelected }
                  : styles.difficultyBtn
              }
            >
              {diff.label}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={handleStart}
        style={{ ...styles.btn, ...styles.btnLg, ...styles.btnBlock }}
      >
        ゲームスタート
      </button>
    </div>
  )
}
