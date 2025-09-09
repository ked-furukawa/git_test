interface StartScreenProps {
  totalQuestions: number;
  onStartQuiz: () => void;
}

const StartScreen = ({ totalQuestions, onStartQuiz }: StartScreenProps) => {
  return (
    <div style={{
      textAlign: 'center' as const,
      maxWidth: '700px',
      margin: '0 auto'
    }}>
      <div style={{
        animation: 'fadeInUp 0.6s ease'
      }}>
        <div style={{
          fontSize: '4rem',
          marginBottom: '16px'
        }}>🎯</div>
        <h2 style={{
          color: '#374151',
          fontSize: '2.25rem',
          marginBottom: '16px',
          fontWeight: 700
        }}>クイズにチャレンジしよう！</h2>
        <p style={{
          color: '#6b7280',
          fontSize: '1.125rem',
          lineHeight: 1.6,
          marginBottom: '32px'
        }}>
          知識を試すクイズアプリです。様々なジャンルの問題に挑戦して、
          あなたの知識レベルをチェックしましょう！
        </p>
        
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '32px',
          marginBottom: '32px',
          flexWrap: 'wrap' as const
        }}>
          <div style={{
            display: 'flex',
            flexDirection: 'column' as const,
            alignItems: 'center',
            gap: '8px'
          }}>
            <span style={{ fontSize: '1.5rem' }}>📝</span>
            <span style={{
              color: '#374151',
              fontWeight: 600
            }}>全{totalQuestions}問</span>
          </div>
          <div style={{
            display: 'flex',
            flexDirection: 'column' as const,
            alignItems: 'center',
            gap: '8px'
          }}>
            <span style={{ fontSize: '1.5rem' }}>⏱️</span>
            <span style={{
              color: '#374151',
              fontWeight: 600
            }}>制限時間なし</span>
          </div>
          <div style={{
            display: 'flex',
            flexDirection: 'column' as const,
            alignItems: 'center',
            gap: '8px'
          }}>
            <span style={{ fontSize: '1.5rem' }}>🏆</span>
            <span style={{
              color: '#374151',
              fontWeight: 600
            }}>スコア記録</span>
          </div>
        </div>

        <div style={{
          background: '#f9fafb',
          borderRadius: '12px',
          padding: '24px',
          marginBottom: '32px',
          textAlign: 'left' as const
        }}>
          <h3 style={{
            color: '#374151',
            margin: '0 0 16px 0'
          }}>📋 ルール</h3>
          <ul style={{
            margin: 0,
            paddingLeft: '24px',
            color: '#6b7280'
          }}>
            <li style={{ marginBottom: '8px' }}>各問題には4つの選択肢があります</li>
            <li style={{ marginBottom: '8px' }}>正解だと思う選択肢を1つ選んでください</li>
            <li style={{ marginBottom: '8px' }}>一度選択すると変更できません</li>
            <li style={{ marginBottom: '8px' }}>最後に結果とスコアが表示されます</li>
          </ul>
        </div>

        <button 
          style={{
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            color: 'white',
            border: 'none',
            padding: '16px 32px',
            fontSize: '1.25rem',
            fontWeight: 600,
            borderRadius: '12px',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(16, 185, 129, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(16, 185, 129, 0.3)';
          }}
          onClick={onStartQuiz}
        >
          🚀 クイズを始める
        </button>
      </div>
    </div>
  );
};

export default StartScreen;
