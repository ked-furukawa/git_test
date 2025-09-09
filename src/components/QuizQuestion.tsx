import { useState } from 'react';
import type { Question } from './QuizApp';

interface QuizQuestionProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onSubmitAnswer: (answerIndex: number) => void;
}

const QuizQuestion = ({ 
  question, 
  questionNumber, 
  totalQuestions, 
  onSubmitAnswer 
}: QuizQuestionProps) => {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleAnswerSelect = (answerIndex: number) => {
    if (!isSubmitted) {
      setSelectedAnswer(answerIndex);
    }
  };

  const handleSubmit = () => {
    if (selectedAnswer !== null) {
      setIsSubmitted(true);
      // 少し遅延を入れて回答結果を見せてから次へ
      setTimeout(() => {
        onSubmitAnswer(selectedAnswer);
        setSelectedAnswer(null);
        setIsSubmitted(false);
      }, 1500);
    }
  };

  const getOptionStyle = (optionIndex: number): React.CSSProperties => {
    let borderColor = '#e5e7eb';
    let background = 'white';
    
    if (selectedAnswer === optionIndex) {
      borderColor = '#3b82f6';
      background = '#dbeafe';
    }
    
    if (isSubmitted) {
      if (optionIndex === question.correctAnswer) {
        borderColor = '#10b981';
        background = '#d1fae5';
      } else if (selectedAnswer === optionIndex && optionIndex !== question.correctAnswer) {
        borderColor = '#ef4444';
        background = '#fee2e2';
      }
    }
    
    return {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      padding: '16px 24px',
      border: `2px solid ${borderColor}`,
      borderRadius: '12px',
      background,
      cursor: isSubmitted ? 'not-allowed' : 'pointer',
      transition: 'all 0.3s ease',
      textAlign: 'left' as const,
      fontSize: '1rem'
    };
  };

  const getOptionLetterStyle = (optionIndex: number): React.CSSProperties => {
    let background = '#374151';
    
    if (selectedAnswer === optionIndex) {
      background = '#3b82f6';
    }
    
    if (isSubmitted) {
      if (optionIndex === question.correctAnswer) {
        background = '#10b981';
      } else if (selectedAnswer === optionIndex && optionIndex !== question.correctAnswer) {
        background = '#ef4444';
      }
    }
    
    return {
      background,
      color: 'white',
      width: '32px',
      height: '32px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 600,
      flexShrink: 0
    };
  };

  return (
    <div style={{
      width: '100%',
      maxWidth: '800px',
      margin: '0 auto'
    }}>
      <div style={{
        textAlign: 'center' as const,
        marginBottom: '32px'
      }}>
        <div style={{
          background: '#e5e7eb',
          color: '#374151',
          padding: '8px 16px',
          borderRadius: '20px',
          fontWeight: 600,
          display: 'inline-block'
        }}>
          問題 {questionNumber} / {totalQuestions}
        </div>
      </div>

      <div>
        <h2 style={{
          color: '#374151',
          fontSize: '1.5rem',
          marginBottom: '32px',
          textAlign: 'center' as const,
          lineHeight: 1.5
        }}>{question.question}</h2>
        
        <div style={{
          display: 'flex',
          flexDirection: 'column' as const,
          gap: '16px',
          marginBottom: '32px'
        }}>
          {question.options.map((option, index) => (
            <button
              key={index}
              style={getOptionStyle(index)}
              onClick={() => handleAnswerSelect(index)}
              disabled={isSubmitted}
              onMouseEnter={(e) => {
                if (!isSubmitted && selectedAnswer !== index) {
                  e.currentTarget.style.borderColor = '#3b82f6';
                  e.currentTarget.style.background = '#eff6ff';
                }
              }}
              onMouseLeave={(e) => {
                if (!isSubmitted && selectedAnswer !== index) {
                  e.currentTarget.style.borderColor = '#e5e7eb';
                  e.currentTarget.style.background = 'white';
                }
              }}
            >
              <span style={getOptionLetterStyle(index)}>
                {String.fromCharCode(65 + index)}
              </span>
              <span style={{
                flex: 1,
                fontWeight: 500
              }}>{option}</span>
              {isSubmitted && index === question.correctAnswer && (
                <span style={{
                  fontSize: '1.25rem',
                  fontWeight: 'bold',
                  color: '#10b981'
                }}>✓</span>
              )}
              {isSubmitted && selectedAnswer === index && index !== question.correctAnswer && (
                <span style={{
                  fontSize: '1.25rem',
                  fontWeight: 'bold',
                  color: '#ef4444'
                }}>✗</span>
              )}
            </button>
          ))}
        </div>

        {isSubmitted && question.explanation && (
          <div style={{
            background: '#f0f9ff',
            border: '1px solid #0ea5e9',
            borderRadius: '12px',
            padding: '24px',
            marginBottom: '24px'
          }}>
            <h4 style={{
              color: '#0369a1',
              margin: '0 0 8px 0'
            }}>💡 解説</h4>
            <p style={{
              color: '#0c4a6e',
              margin: 0
            }}>{question.explanation}</p>
          </div>
        )}

        {!isSubmitted && (
          <div style={{
            textAlign: 'center' as const
          }}>
            <button
              style={{
                background: selectedAnswer !== null 
                  ? 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)'
                  : '#9ca3af',
                color: 'white',
                border: 'none',
                padding: '14px 32px',
                fontSize: '1rem',
                fontWeight: 600,
                borderRadius: '12px',
                cursor: selectedAnswer !== null ? 'pointer' : 'not-allowed',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                if (selectedAnswer !== null) {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(59, 130, 246, 0.4)';
                }
              }}
              onMouseLeave={(e) => {
                if (selectedAnswer !== null) {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }
              }}
              onClick={handleSubmit}
              disabled={selectedAnswer === null}
            >
              {selectedAnswer !== null ? '回答を確定' : '選択肢を選んでください'}
            </button>
          </div>
        )}

        {isSubmitted && (
          <div style={{
            textAlign: 'center' as const,
            color: '#6b7280',
            fontWeight: 500
          }}>
            <p>次の問題に進みます...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizQuestion;
