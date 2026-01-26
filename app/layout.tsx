import { baseStyle, styles } from "./styles/baseStyle"

export const metadata = {
  title: "Font Quiz - フォントクイズゲーム",
  description: "フォントの知識をテストするクイズゲーム",
}

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="ja" style={{ ...baseStyle, background: "#fafafa", colorScheme: "light" }}>
      <body style={{ ...baseStyle, lineHeight: 1.5, color: "#1a1a1a" }}>
        <header style={styles.header}>
          <div style={styles.headerContent}>
            <h1 style={styles.headerTitle}>Font Quiz</h1>
          </div>
        </header>
        <main style={baseStyle}>{children}</main>
        <footer style={styles.footer}>
          <p style={baseStyle}>Font Quiz - フォントの知識をテストしよう</p>
        </footer>
      </body>
    </html>
  )
}

export default RootLayout
