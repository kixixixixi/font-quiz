"use client"

import { FC } from "react"
import type { GameResult } from "../types"
import { styles } from "../styles/baseStyle"

interface ResultScreenProps {
  result: GameResult
  onRetry: () => void
  onHome: () => void
}

const difficultyLabels = {
  easy: "Easy",
  normal: "Normal",
  hard: "Hard",
}

const modeLabels = {
  "name-to-font": "フォント名 → 表示",
  "font-to-name": "表示 → フォント名",
}

export const ResultScreen: FC<ResultScreenProps> = ({
  result,
  onRetry,
  onHome,
}) => {
  const percentage = Math.round((result.score / result.totalQuestions) * 100)

  const getMessage = () => {
    if (percentage === 100) return "パーフェクト！フォントマスター！"
    if (percentage >= 80) return "すばらしい！"
    if (percentage >= 60) return "よくできました！"
    if (percentage >= 40) return "もう少し！"
    return "頑張りましょう！"
  }

  return (
    <div style={styles.result}>
      <div style={styles.card}>
        <div style={styles.resultScore}>{result.score}/{result.totalQuestions}</div>
        <div style={styles.resultLabel}>{getMessage()}</div>

        <div style={styles.resultStats}>
          <div style={styles.statCard}>
            <div style={styles.statValue}>{percentage}%</div>
            <div style={styles.statLabel}>正答率</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statValue}>{difficultyLabels[result.difficulty]}</div>
            <div style={styles.statLabel}>難易度</div>
          </div>
        </div>

        <div style={styles.resultModeInfo}>
          モード: {modeLabels[result.mode]}
        </div>

        <div style={styles.resultActions}>
          <button onClick={onRetry} style={{ ...styles.btn, ...styles.btnBlock }}>
            もう一度プレイ
          </button>
          <button onClick={onHome} style={{ ...styles.btnOutline, ...styles.btnBlock }}>
            ホームに戻る
          </button>
        </div>
      </div>
    </div>
  )
}
