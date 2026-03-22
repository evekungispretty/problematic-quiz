import { useState } from 'react';
import LandingPage from './components/LandingPage';
import QuizQuestion from './components/QuizQuestion';
import LoadingReveal from './components/LoadingReveal';
import ResultCard from './components/ResultCard';
import { questions } from './data/questions';
import { calculateResult } from './utils/scoring';

const SCREENS = { LANDING: 'landing', QUIZ: 'quiz', LOADING: 'loading', RESULT: 'result' };

export default function App() {
  const [screen, setScreen] = useState(SCREENS.LANDING);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);

  function handleStart() {
    setCurrentQ(0);
    setAnswers([]);
    setResult(null);
    setScreen(SCREENS.QUIZ);
  }

  function handleAnswer(answer) {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);

    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      // Last question answered — compute result then show loading
      const computed = calculateResult(newAnswers);
      setResult(computed);
      setScreen(SCREENS.LOADING);
    }
  }

  function handleLoadingDone() {
    setScreen(SCREENS.RESULT);
  }

  function handleRetake() {
    setCurrentQ(0);
    setAnswers([]);
    setResult(null);
    setScreen(SCREENS.LANDING);
  }

  return (
    <div className="scanlines min-h-screen bg-dark-bg cyber-grid overflow-x-hidden">
      {/* Ambient radial glows */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 20% 20%, rgba(255,0,255,0.07) 0%, transparent 60%), ' +
            'radial-gradient(ellipse 50% 50% at 80% 80%, rgba(0,255,255,0.06) 0%, transparent 60%), ' +
            'radial-gradient(ellipse 40% 40% at 50% 50%, rgba(57,255,20,0.03) 0%, transparent 70%)',
          zIndex: 0,
        }}
      />

      <div className="relative z-10">
        {screen === SCREENS.LANDING && (
          <LandingPage onStart={handleStart} />
        )}
        {screen === SCREENS.QUIZ && (
          <QuizQuestion
            question={questions[currentQ]}
            questionIndex={currentQ}
            totalQuestions={questions.length}
            onAnswer={handleAnswer}
          />
        )}
        {screen === SCREENS.LOADING && (
          <LoadingReveal onDone={handleLoadingDone} />
        )}
        {screen === SCREENS.RESULT && result && (
          <ResultCard result={result} onRetake={handleRetake} />
        )}
      </div>
    </div>
  );
}
