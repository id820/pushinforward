import { useState } from 'react';
import { TRIVIA_QUESTIONS, ASSETS } from '../data';
import { TriviaState } from '../types';
import { Check, X, RotateCcw, Award, CheckCircle2, ChevronRight, HelpCircle, Heart, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function TriviaGame() {
  const [gameState, setGameState] = useState<TriviaState>({
    currentQuestionIndex: 0,
    selectedAnswer: null,
    answered: false,
    score: 0,
    isGameOver: false,
    userAnswers: {},
  });

  const [hasContributed, setHasContributed] = useState(false);
  const [showShareNotification, setShowShareNotification] = useState(false);

  const currentQuestion = TRIVIA_QUESTIONS[gameState.currentQuestionIndex];

  const handleAnswerSelect = (option: string) => {
    if (gameState.answered) return;

    setGameState((prev) => ({
      ...prev,
      selectedAnswer: option,
      answered: true,
      userAnswers: {
        ...prev.userAnswers,
        [prev.currentQuestionIndex]: option,
      },
      score: option === currentQuestion.correctAnswer ? prev.score + currentQuestion.points : prev.score,
    }));
  };

  const handleNextQuestion = () => {
    if (gameState.currentQuestionIndex < TRIVIA_QUESTIONS.length - 1) {
      setGameState((prev) => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1,
        selectedAnswer: null,
        answered: false,
      }));
    } else {
      setGameState((prev) => ({
        ...prev,
        isGameOver: true,
      }));
    }
  };

  const resetGame = () => {
    setGameState({
      currentQuestionIndex: 0,
      selectedAnswer: null,
      answered: false,
      score: 0,
      isGameOver: false,
      userAnswers: {},
    });
    setHasContributed(false);
  };

  const triggerMockShare = () => {
    setShowShareNotification(true);
    setTimeout(() => {
      setShowShareNotification(false);
    }, 3000);
  };

  return (
    <section id="interactive-play" className="py-20 bg-gradient-to-b from-white via-brand-pink-soft/30 to-white overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Title / Section Header */}
        <div className="text-center mb-12">
          <span className="font-sans text-xs font-black tracking-widest uppercase bg-brand-pink-soft px-4 py-1.5 rounded-full border border-brand-pink-light text-brand-pink-dark">
            Interactive Live Demo
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-gray-900 mt-3 mb-4 uppercase tracking-tighter">
            Play Trivia, Support Creators
          </h2>
          <p className="font-sans text-gray-600 max-w-2xl mx-auto text-base sm:text-lg">
            Experience our hand-crafted quiz gameplay instantly. Answer questions designed to spark your ambition and support creative growth.
          </p>
        </div>

        {/* Share Notification Alert */}
        <AnimatePresence>
          {showShareNotification && (
            <motion.div
              initial={{ opacity: 0, y: -40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="fixed top-24 left-1/2 transform -translate-x-1/2 z-50 bg-gray-900 text-white px-5 py-3 rounded-full shadow-lg flex items-center gap-2 text-sm font-medium"
            >
              <Check className="w-4 h-4 text-emerald-400" />
              Demo Link copied! Invite your friends to crush it!
            </motion.div>
          )}
        </AnimatePresence>

        {/* Trivia Interactive Console */}
        <div className="relative bg-white rounded-3xl border border-brand-pink-light shadow-2xl overflow-hidden">
          
          {/* Support Indicator Ribbon */}
          <div className="bg-gradient-to-r from-brand-pink-medium to-brand-pink-dark text-white py-2.5 px-4 text-center text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2">
            <Heart className="w-3.5 h-3.5 fill-current animate-pulse text-brand-pink-light" />
            Every question answered supports Ambition Crush directly!
          </div>

          <div className="p-6 sm:p-10">
            
            <AnimatePresence mode="wait">
              {!gameState.isGameOver ? (
                <motion.div
                  key={gameState.currentQuestionIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Category & Points Block */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs font-semibold text-brand-pink-dark bg-brand-pink-soft px-3 py-1 rounded-md border border-brand-pink-light/60">
                      Category: {currentQuestion.category}
                    </span>
                    <span className="font-mono text-xs text-gray-500 font-semibold">
                      Question {gameState.currentQuestionIndex + 1} of {TRIVIA_QUESTIONS.length}
                    </span>
                  </div>

                  {/* Question Title */}
                  <h3 className="font-display font-extrabold text-xl sm:text-2xl text-gray-950 mb-8 leading-tight">
                    {currentQuestion.question}
                  </h3>

                  {/* Options List */}
                  <div className="space-y-3.5 mb-8">
                    {currentQuestion.options.map((option, idx) => {
                      const isSelected = gameState.selectedAnswer === option;
                      const isCorrect = option === currentQuestion.correctAnswer;
                      const isWrongAndSelected = isSelected && !isCorrect;
                      const showCorrectIndicator = gameState.answered && isCorrect;
                      const showWrongIndicator = gameState.answered && isWrongAndSelected;

                      let btnStyle = 'border-gray-100 text-gray-700 hover:bg-brand-pink-soft/40 hover:border-brand-pink-light';
                      if (gameState.answered) {
                        if (isCorrect) {
                          btnStyle = 'border-emerald-200 bg-emerald-50/50 text-emerald-800';
                        } else if (isWrongAndSelected) {
                          btnStyle = 'border-brand-pink/50 bg-brand-pink-soft/50 text-brand-pink-dark';
                        } else {
                          btnStyle = 'border-gray-50 bg-gray-50/30 text-gray-400 cursor-not-allowed';
                        }
                      } else if (isSelected) {
                        btnStyle = 'border-brand-pink bg-brand-pink-soft text-brand-pink-dark';
                      }

                      return (
                        <button
                          key={idx}
                          onClick={() => handleAnswerSelect(option)}
                          disabled={gameState.answered}
                          className={`w-full text-left p-4.5 rounded-2xl border text-sm sm:text-base font-medium transition-all duration-200 flex items-center justify-between cursor-pointer ${btnStyle}`}
                        >
                          <span className="flex items-center gap-3">
                            <span className="font-mono text-xs text-gray-400 bg-gray-50 px-2 py-0.5 rounded-md border border-gray-100 shrink-0">
                              {String.fromCharCode(65 + idx)}
                            </span>
                            <span className="leading-snug">{option}</span>
                          </span>
                          
                          {/* Right Feedback Icons */}
                          {showCorrectIndicator && (
                            <span className="p-1 rounded-full bg-emerald-100 text-emerald-700 font-bold">
                              <Check className="w-4 h-4" />
                            </span>
                          )}
                          {showWrongIndicator && (
                            <span className="p-1 rounded-full bg-brand-pink-soft text-brand-pink-dark">
                              <X className="w-4 h-4" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Bottom Panel & Navigation */}
                  <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-brand-pink-soft gap-4">
                    {/* Real-time score ticker */}
                    <div className="flex items-center gap-2">
                      <Award className="w-5 h-5 text-brand-pink-medium" />
                      <span className="font-sans text-sm text-gray-600">
                        Score: <span className="font-mono font-bold text-gray-900">{gameState.score}</span> pts
                      </span>
                    </div>

                    {/* Progress Fill Bar */}
                    <div className="w-24 sm:w-32 bg-gray-100 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-brand-pink-medium h-full transition-all duration-500 ease-out"
                        style={{
                          width: `${((gameState.currentQuestionIndex + (gameState.answered ? 1 : 0)) / TRIVIA_QUESTIONS.length) * 100}%`,
                        }}
                      />
                    </div>

                    {/* Action button */}
                    <button
                      onClick={handleNextQuestion}
                      disabled={!gameState.answered}
                      className={`inline-flex items-center gap-1.5 px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider shadow-sm transition-all duration-300 cursor-pointer ${
                        gameState.answered
                          ? 'bg-brand-pink-medium text-white hover:bg-brand-pink-dark hover:-translate-y-0.5'
                          : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      {gameState.currentQuestionIndex === TRIVIA_QUESTIONS.length - 1 ? 'End Trivia' : 'Next Question'}
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ) : (
                /* Game Over Panel: Supporting Creators Final screen */
                <motion.div
                  key="gameover"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-center py-6"
                >
                  <Award className="w-16 h-16 text-brand-pink-medium mx-auto mb-4 animate-bounce" />
                  <h3 className="font-display font-black text-2xl sm:text-4xl text-gray-900 mb-2 uppercase tracking-tighter">
                    Trivia Round Completed!
                  </h3>
                  <p className="font-sans text-gray-600 mb-6">
                    You scored <span className="font-mono font-bold text-gray-900 text-lg">{gameState.score}</span> out of{' '}
                    <span className="font-sans font-bold text-gray-900">{TRIVIA_QUESTIONS.length * 10}</span> points.
                  </p>

                  {/* Impact Statistics Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto mb-8">
                    <div className="bg-brand-pink-soft/30 p-4 rounded-2xl border border-brand-pink-light/40">
                      <div className="font-mono font-black text-2xl text-brand-pink-medium">
                        {Math.floor(gameState.score / 10) * 12}ml
                      </div>
                      <div className="text-2xs font-bold uppercase tracking-wider text-brand-pink-dark mt-1">
                        Creativity Flow Fueled
                      </div>
                    </div>
                    <div className="bg-brand-pink-soft/30 p-4 rounded-2xl border border-brand-pink-light/40">
                      <div className="font-mono font-black text-2xl text-brand-pink-medium">
                        +100%
                      </div>
                      <div className="text-2xs font-bold uppercase tracking-wider text-brand-pink-dark mt-1">
                        Development Support
                      </div>
                    </div>
                  </div>

                  {/* Interactive Button to Double Supporting score */}
                  <div className="max-w-md mx-auto bg-gray-50 border border-gray-100 p-5 rounded-2xl mb-8">
                    <p className="font-sans text-xs text-gray-500 leading-relaxed mb-4">
                      {hasContributed 
                        ? "🎉 Amazing! You've activated supporter boost. This has tripled the simulated contribution rate." 
                        : "Ready to double down? Click below to activate Creator Boost-saving ad allocations and double this score's simulated support values."}
                    </p>
                    <button
                      onClick={() => setHasContributed(true)}
                      disabled={hasContributed}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                        hasContributed
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-brand-pink-medium text-white hover:bg-brand-pink-dark'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${hasContributed ? 'fill-emerald-800' : 'fill-white'}`} />
                      {hasContributed ? 'Support Boost Activated!' : 'Activate Support Boost!'}
                    </button>
                  </div>

                  {/* Call to Actions */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button
                      onClick={resetGame}
                      className="inline-flex items-center gap-1.5 px-6 py-3 border border-gray-200 text-sm font-semibold rounded-full text-gray-700 bg-white hover:bg-gray-50 shadow-2xs transition-all cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Play Again
                    </button>

                    <button
                      onClick={triggerMockShare}
                      className="inline-flex items-center gap-1.5 px-6 py-3 border-2 border-brand-pink text-sm font-bold uppercase tracking-wider rounded-full text-brand-pink-dark bg-brand-pink-soft hover:bg-brand-pink-light shadow-2xs transition-all cursor-pointer"
                    >
                      <Share2 className="w-4 h-4" />
                      Invite Friends
                    </button>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>

          </div>

          {/* Bottom helper footnote */}
          <div className="bg-gray-50 border-t border-brand-pink-soft px-6 py-4 flex flex-col sm:flex-row items-center justify-between text-2xs text-gray-500 gap-2">
            <span className="flex items-center gap-1.5 font-medium leading-none">
              <HelpCircle className="w-3.5 h-3.5 text-brand-pink-medium animate-pulse" />
              This demo runs fully in your browser with zero external network lag.
            </span>
            <span className="font-mono text-brand-pink-dark font-bold bg-brand-pink-soft px-2.5 py-1 rounded-sm border border-brand-pink-light/40">
              AMBITION_CH_CLIENT v1.0
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}
