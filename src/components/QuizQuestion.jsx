import { useState, useEffect } from 'react';
import ProgressBar from './ProgressBar';

const ANSWER_LABELS = ['A', 'B', 'C', 'D'];

export default function QuizQuestion({ question, questionIndex, totalQuestions, onAnswer }) {
  const [selected, setSelected] = useState(null);
  const [isLeaving, setIsLeaving] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Trigger entrance animation
  useEffect(() => {
    setIsVisible(false);
    setSelected(null);
    const t = setTimeout(() => setIsVisible(true), 30);
    return () => clearTimeout(t);
  }, [question.id]);

  function handleSelect(answer, index) {
    if (selected !== null) return;
    setSelected(index);

    // Brief pause to show selection, then transition out
    setTimeout(() => {
      setIsLeaving(true);
      setTimeout(() => {
        onAnswer(answer);
        setIsLeaving(false);
      }, 350);
    }, 380);
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div
        className="w-full max-w-2xl space-y-8 transition-all duration-350"
        style={{
          opacity: isLeaving ? 0 : isVisible ? 1 : 0,
          transform: isLeaving
            ? 'translateX(-40px)'
            : isVisible
            ? 'translateX(0)'
            : 'translateX(40px)',
        }}
      >
        {/* Progress */}
        <div className="w-full">
          <ProgressBar current={questionIndex} total={totalQuestions} />
        </div>

        {/* Question card */}
        <div
          className="glass-panel rounded-xl p-6 md:p-8 relative overflow-hidden"
          style={{
            border: '1px solid rgba(0,255,255,0.2)',
            boxShadow: '0 0 40px rgba(0,255,255,0.06), 0 20px 60px rgba(0,0,0,0.6)',
          }}
        >
          {/* Question number accent */}
          <div
            className="absolute top-0 left-0 right-0 h-[2px]"
            style={{
              background: `linear-gradient(90deg, transparent, rgba(0,255,255,0.8) ${
                ((questionIndex + 1) / totalQuestions) * 100
              }%, transparent)`,
            }}
          />

          <div className="flex items-start gap-4 mb-2">
            <span
              className="font-mono font-bold text-xs tracking-widest uppercase shrink-0 mt-1"
              style={{ color: 'rgba(0,255,255,0.5)' }}
            >
              Q{String(questionIndex + 1).padStart(2, '0')}
            </span>
            <div>
              <h2
                className="font-display font-bold text-xl md:text-2xl text-white leading-tight"
                style={{ letterSpacing: '-0.01em' }}
              >
                {question.text}
              </h2>
              {question.subtext && (
                <p
                  className="font-body text-sm mt-2 italic"
                  style={{ color: 'rgba(255,0,255,0.55)' }}
                >
                  {question.subtext}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Answers */}
        <div className="space-y-3">
          {question.answers.map((answer, i) => {
            const isChosen = selected === i;
            const isOther = selected !== null && selected !== i;

            return (
              <button
                key={i}
                onClick={() => handleSelect(answer, i)}
                disabled={selected !== null}
                className="answer-btn w-full text-left rounded-xl p-4 md:p-5 group transition-all duration-200"
                style={{
                  background: isChosen
                    ? 'rgba(255,0,255,0.12)'
                    : 'rgba(13,13,34,0.6)',
                  border: isChosen
                    ? '1px solid rgba(255,0,255,0.7)'
                    : '1px solid rgba(255,255,255,0.08)',
                  boxShadow: isChosen
                    ? '0 0 20px rgba(255,0,255,0.25), 0 0 60px rgba(255,0,255,0.08)'
                    : 'none',
                  opacity: isOther ? 0.35 : 1,
                  backdropFilter: 'blur(12px)',
                  cursor: selected !== null ? 'default' : 'pointer',
                  transform: isChosen ? 'translateX(6px) scale(1.01)' : undefined,
                }}
              >
                <div className="flex items-start gap-4">
                  {/* Label badge */}
                  <span
                    className="shrink-0 w-7 h-7 rounded flex items-center justify-center font-mono font-bold text-xs transition-all duration-200"
                    style={{
                      background: isChosen
                        ? 'rgba(255,0,255,0.3)'
                        : 'rgba(255,255,255,0.07)',
                      border: isChosen
                        ? '1px solid rgba(255,0,255,0.8)'
                        : '1px solid rgba(255,255,255,0.12)',
                      color: isChosen ? '#ff00ff' : 'rgba(255,255,255,0.4)',
                      textShadow: isChosen ? '0 0 8px #ff00ff' : 'none',
                      boxShadow: isChosen ? '0 0 10px rgba(255,0,255,0.4)' : 'none',
                    }}
                  >
                    {isChosen ? '✓' : ANSWER_LABELS[i]}
                  </span>

                  {/* Answer text */}
                  <p
                    className="font-body text-sm md:text-base leading-relaxed pt-0.5 transition-colors duration-200"
                    style={{
                      color: isChosen
                        ? '#ffffff'
                        : isOther
                        ? 'rgba(224,224,255,0.4)'
                        : 'rgba(224,224,255,0.82)',
                    }}
                  >
                    {answer.text}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom microcopy */}
        <div className="text-center">
          <p
            className="font-mono text-xs"
            style={{ color: 'rgba(255,255,255,0.18)' }}
          >
            {selected === null
              ? '// SELECT ONE ANSWER TO CONTINUE'
              : '// LOGGING RESPONSE... JUDGMENT INCOMING'}
          </p>
        </div>
      </div>
    </div>
  );
}
