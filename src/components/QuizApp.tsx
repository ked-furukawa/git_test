import { useState } from 'react';
import StartScreen from './StartScreen.tsx';
import QuizQuestion from './QuizQuestion.tsx';
import ResultScreen from './ResultScreen.tsx';

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

export interface QuizState {
  currentScreen: 'start' | 'quiz' | 'result';
  currentQuestionIndex: number;
  score: number;
  userAnswers: (number | null)[];
  timeStarted: Date | null;
  timeCompleted: Date | null;
}

// サンプル問題データ
const sampleQuestions: Question[] = [
  {
    id: 1,
    question: "日本の首都はどこですか？",
    options: ["大阪", "東京", "京都", "横浜"],
    correctAnswer: 1,
    explanation: "日本の首都は東京です。"
  },
  {
    id: 2,
    question: "世界で一番高い山は何ですか？",
    options: ["富士山", "エベレスト", "キリマンジャロ", "マッキンリー"],
    correctAnswer: 1,
    explanation: "エベレストは標高8,848mで世界最高峰です。"
  },
  {
    id: 3,
    question: "プログラミング言語のJavaScriptが最初に開発されたのはいつですか？",
    options: ["1993年", "1995年", "1997年", "1999年"],
    correctAnswer: 1,
    explanation: "JavaScriptは1995年にブレンダン・アイクによって開発されました。"
  },
  {
    id: 4,
    question: "地球の衛星の名前は何ですか？",
    options: ["太陽", "月", "火星", "金星"],
    correctAnswer: 1,
    explanation: "地球の衛星は月です。"
  },
  {
    id: 5,
    question: "水の化学式は何ですか？",
    options: ["H2O", "CO2", "NaCl", "CH4"],
    correctAnswer: 0,
    explanation: "水の化学式はH2O（水素2つと酸素1つ）です。"
  }
];

const QuizApp = () => {
  const [quizState, setQuizState] = useState<QuizState>({
    currentScreen: 'start',
    currentQuestionIndex: 0,
    score: 0,
    userAnswers: new Array(sampleQuestions.length).fill(null),
    timeStarted: null,
    timeCompleted: null
  });

  const [questions] = useState<Question[]>(sampleQuestions);

  const startQuiz = () => {
    setQuizState(prev => ({
      ...prev,
      currentScreen: 'quiz',
      currentQuestionIndex: 0,
      score: 0,
      userAnswers: new Array(questions.length).fill(null),
      timeStarted: new Date(),
      timeCompleted: null
    }));
  };

  const submitAnswer = (answerIndex: number) => {
    const currentQuestion = questions[quizState.currentQuestionIndex];
    const isCorrect = answerIndex === currentQuestion.correctAnswer;
    
    const newUserAnswers = [...quizState.userAnswers];
    newUserAnswers[quizState.currentQuestionIndex] = answerIndex;

    const newScore = isCorrect ? quizState.score + 1 : quizState.score;

    if (quizState.currentQuestionIndex === questions.length - 1) {
      // 最後の問題の場合、結果画面へ
      setQuizState(prev => ({
        ...prev,
        currentScreen: 'result',
        score: newScore,
        userAnswers: newUserAnswers,
        timeCompleted: new Date()
      }));
    } else {
      // 次の問題へ
      setQuizState(prev => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1,
        score: newScore,
        userAnswers: newUserAnswers
      }));
    }
  };

  const resetQuiz = () => {
    setQuizState({
      currentScreen: 'start',
      currentQuestionIndex: 0,
      score: 0,
      userAnswers: new Array(questions.length).fill(null),
      timeStarted: null,
      timeCompleted: null
    });
  };

  const renderCurrentScreen = () => {
    switch (quizState.currentScreen) {
      case 'start':
        return (
          <StartScreen
            totalQuestions={questions.length}
            onStartQuiz={startQuiz}
          />
        );
      case 'quiz':
        return (
          <QuizQuestion
            question={questions[quizState.currentQuestionIndex]}
            questionNumber={quizState.currentQuestionIndex + 1}
            totalQuestions={questions.length}
            onSubmitAnswer={submitAnswer}
          />
        );
      case 'result':
        return (
          <ResultScreen
            score={quizState.score}
            totalQuestions={questions.length}
            questions={questions}
            userAnswers={quizState.userAnswers}
            timeStarted={quizState.timeStarted}
            timeCompleted={quizState.timeCompleted}
            onRestart={resetQuiz}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div style={{
      width: '900px',
      maxWidth: '90vw',
      background: 'white',
      borderRadius: '20px',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
      overflow: 'hidden',
      minHeight: '600px'
    }}>
      <header style={{
        background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
        color: 'white',
        padding: '32px',
        textAlign: 'center' as const,
        position: 'relative' as const
      }}>
        <h1 style={{
          margin: 0,
          fontSize: '2.5rem',
          fontWeight: 700,
          textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
        }}>🧠 クイズアプリ</h1>
        {quizState.currentScreen === 'quiz' && (
          <div style={{
            background: 'rgba(255, 255, 255, 0.2)',
            height: '8px',
            borderRadius: '4px',
            marginTop: '24px',
            overflow: 'hidden'
          }}>
            <div style={{
              background: 'linear-gradient(90deg, #10b981, #34d399)',
              height: '100%',
              borderRadius: '4px',
              transition: 'width 0.3s ease',
              width: `${((quizState.currentQuestionIndex + 1) / questions.length) * 100}%`
            }} />
          </div>
        )}
      </header>
      <main style={{
        padding: '32px',
        minHeight: '400px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {renderCurrentScreen()}
      </main>
    </div>
  );
};

export default QuizApp;
