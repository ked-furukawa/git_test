import { useEffect } from 'react'
import QuizApp from './components/QuizApp'

function App() {
  // グローバルリセットスタイルを適用
  useEffect(() => {
    const style = document.createElement('style')
    style.textContent = `
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }
      
      body {
        margin: 0;
        padding: 0;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }
      
      button {
        font-family: inherit;
      }
    `
    document.head.appendChild(style)
    
    // クリーンアップ関数
    return () => {
      document.head.removeChild(style)
    }
  }, [])

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <QuizApp />
    </div>
  )
}

export default App
