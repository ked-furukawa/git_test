import type { Question } from './QuizApp';

interface ResultScreenProps {
  score: number;
  totalQuestions: number;
  questions: Question[];
  userAnswers: (number | null)[];
  timeStarted: Date | null;
  timeCompleted: Date | null;
  onRestart: () => void;
}

const ResultScreen = ({
  score,
  totalQuestions,
  questions,
  userAnswers,
  timeStarted,
  timeCompleted,
  onRestart
}: ResultScreenProps) => {
  const percentage = Math.round((score / totalQuestions) * 100);
  
  const getScoreMessage = () => {
    if (percentage >= 90) return { emoji: '🏆', message: '素晴らしい！完璧です！' };
    if (percentage >= 80) return { emoji: '🎉', message: 'とても良くできました！' };
    if (percentage >= 70) return { emoji: '👏', message: 'よくできました！' };
    if (percentage >= 60) return { emoji: '😊', message: 'まずまずです！' };
    if (percentage >= 50) return { emoji: '📚', message: 'もう少し勉強しましょう！' };
    return { emoji: '💪', message: '次回は頑張りましょう！' };
  };

  const getTimeTaken = () => {
    if (!timeStarted || !timeCompleted) return null;
    const timeDiff = timeCompleted.getTime() - timeStarted.getTime();
    const minutes = Math.floor(timeDiff / 60000);
    const seconds = Math.floor((timeDiff % 60000) / 1000);
    return `${minutes}分${seconds}秒`;
  };

  const scoreMessage = getScoreMessage();

  return (
    <div style={{
      width: '100%',
      maxWidth: '800px',
      margin: '0 auto'
    }}>
      <div style={{
        textAlign: 'center' as const
      }}>
        <div style={{
          marginBottom: '48px'
        }}>
          <div style={{
            fontSize: '4rem',
            marginBottom: '16px'
          }}>{scoreMessage.emoji}</div>
          <h2 style={{
            color: '#374151',
            fontSize: '2.25rem',
            marginBottom: '8px',
            fontWeight: 700
          }}>クイズ完了！</h2>
          <p style={{
            color: '#6b7280',
            fontSize: '1.25rem',
            marginBottom: '32px'
          }}>{scoreMessage.message}</p>
          
          <div style={{
            display: 'flex',
            flexDirection: 'column' as const,
            alignItems: 'center',
            gap: '16px',
            marginBottom: '32px'
          }}>
            <div style={{
              background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
              color: 'white',
              width: '120px',
              height: '120px',
              borderRadius: '50%',
              display: 'flex',
              flexDirection: 'column' as const,
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 10px 30px rgba(59, 130, 246, 0.3)'
            }}>
              <div style={{
                fontSize: '2.5rem',
                fontWeight: 700
              }}>{score}</div>
              <div style={{
                fontSize: '1rem',
                opacity: 0.8
              }}>/ {totalQuestions}</div>
            </div>
            <div style={{
              fontSize: '2rem',
              fontWeight: 700,
              color: '#374151'
            }}>{percentage}%</div>
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '32px',
            marginBottom: '48px',
            flexWrap: 'wrap' as const
          }}>
            <div style={{
              display: 'flex',
              flexDirection: 'column' as const,
              gap: '8px'
            }}>
              <span style={{
                color: '#6b7280',
                fontSize: '0.875rem'
              }}>正解数</span>
              <span style={{
                color: '#374151',
                fontWeight: 600,
                fontSize: '1.125rem'
              }}>{score}問</span>
            </div>
            <div style={{
              display: 'flex',
              flexDirection: 'column' as const,
              gap: '8px'
            }}>
              <span style={{
                color: '#6b7280',
                fontSize: '0.875rem'
              }}>不正解数</span>
              <span style={{
                color: '#374151',
                fontWeight: 600,
                fontSize: '1.125rem'
              }}>{totalQuestions - score}問</span>
            </div>
            {getTimeTaken() && (
              <div style={{
                display: 'flex',
                flexDirection: 'column' as const,
                gap: '8px'
              }}>
                <span style={{
                  color: '#6b7280',
                  fontSize: '0.875rem'
                }}>所要時間</span>
                <span style={{
                  color: '#374151',
                  fontWeight: 600,
                  fontSize: '1.125rem'
                }}>{getTimeTaken()}</span>
              </div>
            )}
          </div>
        </div>

        <div style={{
          background: '#f9fafb',
          borderRadius: '16px',
          padding: '32px',
          marginBottom: '32px',
          textAlign: 'left' as const
        }}>
          <h3 style={{
            color: '#374151',
            margin: '0 0 24px 0',
            textAlign: 'center' as const
          }}>📋 回答の振り返り</h3>
          <div style={{
            display: 'flex',
            flexDirection: 'column' as const,
            gap: '16px'
          }}>
            {questions.map((question, index) => {
              const userAnswer = userAnswers[index];
              const isCorrect = userAnswer === question.correctAnswer;
              
              return (
                <div key={question.id} style={{
                  background: 'white',
                  borderRadius: '12px',
                  padding: '24px',
                  borderLeft: `4px solid ${isCorrect ? '#10b981' : '#ef4444'}`
                }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '16px'
                  }}>
                    <span style={{
                      background: '#e5e7eb',
                      color: '#374151',
                      padding: '4px 12px',
                      borderRadius: '12px',
                      fontWeight: 600,
                      fontSize: '0.875rem'
                    }}>Q{index + 1}</span>
                    <span style={{
                      fontSize: '1.25rem',
                      fontWeight: 'bold',
                      color: isCorrect ? '#10b981' : '#ef4444'
                    }}>
                      {isCorrect ? '✓' : '✗'}
                    </span>
                  </div>
                  <div>
                    <p style={{
                      color: '#374151',
                      fontWeight: 600,
                      margin: '0 0 16px 0'
                    }}>{question.question}</p>
                    <div style={{
                      marginBottom: '16px'
                    }}>
                      <p style={{
                        margin: '8px 0',
                        fontSize: '0.875rem',
                        color: '#6b7280'
                      }}>
                        あなたの回答: {userAnswer !== null ? question.options[userAnswer] : '未回答'}
                      </p>
                      {!isCorrect && (
                        <p style={{
                          margin: '8px 0',
                          fontSize: '0.875rem',
                          color: '#059669',
                          fontWeight: 600
                        }}>
                          正解: {question.options[question.correctAnswer]}
                        </p>
                      )}
                    </div>
                    {question.explanation && (
                      <p style={{
                        background: '#f0f9ff',
                        border: '1px solid #0ea5e9',
                        borderRadius: '8px',
                        padding: '16px',
                        fontSize: '0.875rem',
                        color: '#0c4a6e',
                        margin: 0
                      }}>💡 {question.explanation}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{
          textAlign: 'center' as const
        }}>
          <button 
            style={{
              background: 'linear-gradient(135deg, #7c3aed 0%, #5b21b6 100%)',
              color: 'white',
              border: 'none',
              padding: '16px 32px',
              fontSize: '1.125rem',
              fontWeight: 600,
              borderRadius: '12px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 12px rgba(124, 58, 237, 0.3)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(124, 58, 237, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(124, 58, 237, 0.3)';
            }}
            onClick={onRestart}
          >
            🔄 もう一度挑戦する
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultScreen;
