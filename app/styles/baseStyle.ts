import { CSSProperties } from "react"

// Base style applied to all elements
export const baseStyle: CSSProperties = {
  boxSizing: "border-box",
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  margin: 0,
}

// Color tokens
const colors = {
  bg: "#fafafa",
  surface: "#ffffff",
  text: "#1a1a1a",
  textSecondary: "#666666",
  primary: "#2563eb",
  primaryHover: "#1d4ed8",
  success: "#16a34a",
  error: "#dc2626",
  border: "#e5e5e5",
}

// Common values
const radius = "8px"
const shadow = "0 1px 3px rgba(0, 0, 0, 0.1)"
const shadowLg = "0 4px 12px rgba(0, 0, 0, 0.1)"

// Layout styles
export const styles = {
  // Layout
  container: {
    ...baseStyle,
    maxWidth: "800px",
    margin: "0 auto",
    padding: "2rem 1rem",
  } as CSSProperties,

  header: {
    ...baseStyle,
    background: colors.surface,
    borderBottom: `1px solid ${colors.border}`,
    padding: "1rem",
    position: "sticky",
    top: 0,
    zIndex: 100,
  } as CSSProperties,

  headerContent: {
    ...baseStyle,
    alignItems: "center",
    display: "flex",
    gap: "1rem",
    justifyContent: "space-between",
    margin: "0 auto",
    maxWidth: "800px",
  } as CSSProperties,

  headerTitle: {
    ...baseStyle,
    fontSize: "1.25rem",
    fontWeight: 600,
  } as CSSProperties,

  footer: {
    ...baseStyle,
    borderTop: `1px solid ${colors.border}`,
    color: colors.textSecondary,
    fontSize: "0.875rem",
    padding: "1.5rem 1rem",
    textAlign: "center",
  } as CSSProperties,

  // Card
  card: {
    ...baseStyle,
    background: colors.surface,
    border: `1px solid ${colors.border}`,
    borderRadius: radius,
    boxShadow: shadow,
    padding: "1.5rem",
  } as CSSProperties,

  cardTitle: {
    ...baseStyle,
    fontSize: "1.125rem",
    fontWeight: 600,
    marginBottom: "1rem",
  } as CSSProperties,

  // Button
  btn: {
    ...baseStyle,
    background: colors.primary,
    border: "none",
    borderRadius: radius,
    color: "white",
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: 500,
    padding: "0.75rem 1.5rem",
    transition: "background 0.2s",
  } as CSSProperties,

  btnOutline: {
    ...baseStyle,
    background: "transparent",
    border: `1px solid ${colors.border}`,
    borderRadius: radius,
    color: colors.text,
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: 500,
    padding: "0.75rem 1.5rem",
    transition: "background 0.2s",
  } as CSSProperties,

  btnLg: {
    fontSize: "1.125rem",
    padding: "1rem 2rem",
  } as CSSProperties,

  btnBlock: {
    display: "block",
    width: "100%",
  } as CSSProperties,

  btnDisabled: {
    background: "#94a3b8",
    cursor: "not-allowed",
  } as CSSProperties,

  // Home Page
  home: {
    ...baseStyle,
    textAlign: "center",
  } as CSSProperties,

  homeTitle: {
    ...baseStyle,
    fontSize: "2rem",
    fontWeight: 700,
    marginBottom: "0.5rem",
  } as CSSProperties,

  homeSubtitle: {
    ...baseStyle,
    color: colors.textSecondary,
    marginBottom: "2rem",
  } as CSSProperties,

  modeSelect: {
    ...baseStyle,
    display: "grid",
    gap: "1rem",
    marginBottom: "2rem",
  } as CSSProperties,

  modeCard: {
    ...baseStyle,
    background: colors.surface,
    border: `2px solid ${colors.border}`,
    borderRadius: radius,
    cursor: "pointer",
    padding: "1.5rem",
    textAlign: "left",
    transition: "border-color 0.2s, box-shadow 0.2s",
  } as CSSProperties,

  modeCardSelected: {
    borderColor: colors.primary,
    boxShadow: "0 0 0 3px rgba(37, 99, 235, 0.1)",
  } as CSSProperties,

  modeCardTitle: {
    ...baseStyle,
    fontSize: "1rem",
    marginBottom: "0.25rem",
  } as CSSProperties,

  modeCardDescription: {
    ...baseStyle,
    color: colors.textSecondary,
    fontSize: "0.875rem",
  } as CSSProperties,

  difficultySelect: {
    ...baseStyle,
    display: "flex",
    gap: "0.5rem",
    justifyContent: "center",
    marginBottom: "2rem",
  } as CSSProperties,

  difficultyBtn: {
    ...baseStyle,
    background: colors.surface,
    border: `1px solid ${colors.border}`,
    borderRadius: radius,
    color: colors.text,
    cursor: "pointer",
    fontSize: "0.875rem",
    padding: "0.5rem 1rem",
    transition: "all 0.2s",
  } as CSSProperties,

  difficultyBtnSelected: {
    background: colors.primary,
    borderColor: colors.primary,
    color: "white",
  } as CSSProperties,

  // Quiz Page
  quizHeader: {
    ...baseStyle,
    alignItems: "center",
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "1.5rem",
  } as CSSProperties,

  quizProgress: {
    ...baseStyle,
    color: colors.textSecondary,
    fontSize: "0.875rem",
  } as CSSProperties,

  quizScore: {
    ...baseStyle,
    fontWeight: 600,
  } as CSSProperties,

  progressBar: {
    ...baseStyle,
    background: colors.border,
    borderRadius: "4px",
    height: "4px",
    marginBottom: "2rem",
    overflow: "hidden",
  } as CSSProperties,

  progressBarFill: {
    ...baseStyle,
    background: colors.primary,
    height: "100%",
    transition: "width 0.3s",
  } as CSSProperties,

  questionCard: {
    ...baseStyle,
    background: colors.surface,
    border: `1px solid ${colors.border}`,
    borderRadius: radius,
    boxShadow: shadow,
    padding: "1.5rem",
    marginBottom: "1.5rem",
  } as CSSProperties,

  questionPrompt: {
    ...baseStyle,
    color: colors.textSecondary,
    fontSize: "0.875rem",
    marginBottom: "0.5rem",
  } as CSSProperties,

  questionTarget: {
    ...baseStyle,
    fontSize: "1.25rem",
    fontWeight: 600,
    marginBottom: "1rem",
  } as CSSProperties,

  fontDisplay: {
    ...baseStyle,
    background: colors.bg,
    borderRadius: radius,
    fontSize: "3rem",
    padding: "2rem",
    textAlign: "center",
  } as CSSProperties,

  // Options
  options: {
    ...baseStyle,
    display: "grid",
    gap: "0.75rem",
  } as CSSProperties,

  option: {
    ...baseStyle,
    alignItems: "center",
    background: colors.surface,
    border: `2px solid ${colors.border}`,
    borderRadius: radius,
    cursor: "pointer",
    display: "flex",
    gap: "1rem",
    padding: "1rem",
    textAlign: "left",
    transition: "all 0.2s",
    width: "100%",
  } as CSSProperties,

  optionDisabled: {
    cursor: "default",
  } as CSSProperties,

  optionCorrect: {
    background: "#f0fdf4",
    borderColor: colors.success,
  } as CSSProperties,

  optionIncorrect: {
    background: "#fef2f2",
    borderColor: colors.error,
  } as CSSProperties,

  optionFontPreview: {
    ...baseStyle,
    background: colors.bg,
    borderRadius: "4px",
    flexShrink: 0,
    fontSize: "1.5rem",
    height: "60px",
    lineHeight: "60px",
    textAlign: "center",
    width: "100px",
  } as CSSProperties,

  optionName: {
    ...baseStyle,
    flex: 1,
    fontWeight: 500,
  } as CSSProperties,

  optionIndicator: {
    ...baseStyle,
    fontSize: "1.25rem",
  } as CSSProperties,

  // Feedback
  feedback: {
    ...baseStyle,
    marginTop: "1.5rem",
  } as CSSProperties,

  feedbackResult: {
    ...baseStyle,
    alignItems: "center",
    display: "flex",
    fontSize: "1.125rem",
    fontWeight: 600,
    gap: "0.5rem",
    marginBottom: "0.75rem",
  } as CSSProperties,

  feedbackResultCorrect: {
    color: colors.success,
  } as CSSProperties,

  feedbackResultIncorrect: {
    color: colors.error,
  } as CSSProperties,

  feedbackDescription: {
    ...baseStyle,
    background: colors.bg,
    borderRadius: radius,
    color: colors.textSecondary,
    fontSize: "0.875rem",
    lineHeight: 1.6,
    padding: "1rem",
  } as CSSProperties,

  feedbackActions: {
    ...baseStyle,
    display: "flex",
    gap: "0.75rem",
    marginTop: "1.5rem",
  } as CSSProperties,

  // Result Page
  result: {
    ...baseStyle,
    textAlign: "center",
  } as CSSProperties,

  resultScore: {
    ...baseStyle,
    fontSize: "4rem",
    fontWeight: 700,
    marginBottom: "0.5rem",
  } as CSSProperties,

  resultLabel: {
    ...baseStyle,
    color: colors.textSecondary,
    fontSize: "1.125rem",
    marginBottom: "2rem",
  } as CSSProperties,

  resultStats: {
    ...baseStyle,
    display: "grid",
    gap: "1rem",
    gridTemplateColumns: "repeat(2, 1fr)",
    marginBottom: "2rem",
  } as CSSProperties,

  statCard: {
    ...baseStyle,
    background: colors.bg,
    borderRadius: radius,
    padding: "1rem",
  } as CSSProperties,

  statValue: {
    ...baseStyle,
    fontSize: "1.5rem",
    fontWeight: 600,
  } as CSSProperties,

  statLabel: {
    ...baseStyle,
    color: colors.textSecondary,
    fontSize: "0.875rem",
  } as CSSProperties,

  resultActions: {
    ...baseStyle,
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem",
  } as CSSProperties,

  resultModeInfo: {
    ...baseStyle,
    marginBottom: "1.5rem",
    color: colors.textSecondary,
    fontSize: "0.875rem",
  } as CSSProperties,

  // Back Link
  backLink: {
    ...baseStyle,
    background: "transparent",
    border: "none",
    color: colors.textSecondary,
    cursor: "pointer",
    fontSize: "0.875rem",
    padding: 0,
    marginBottom: "1rem",
    display: "inline-block",
  } as CSSProperties,
}
