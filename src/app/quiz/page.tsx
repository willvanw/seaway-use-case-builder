'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { quizQuestions } from '@/data/quizQuestions'

export default function QuizPage() {
  const router = useRouter()
  const [currentQ, setCurrentQ] = useState(0)
  const [answers, setAnswers] = useState<Record<number, Record<string, number>>>({})
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [timeLeft, setTimeLeft] = useState(5 * 60) // 5 minutes in seconds
  const [isStarted, setIsStarted] = useState(false)
  const [name, setName] = useState('')
  const [direction, setDirection] = useState(1)

  const totalQuestions = quizQuestions.length
  const progress = ((currentQ) / totalQuestions) * 100
  const question = quizQuestions[currentQ]

  // Timer
  useEffect(() => {
    if (!isStarted || timeLeft <= 0) return
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          // Auto-submit with whatever answers we have
          if (Object.keys(answers).length > 0) {
            localStorage.setItem('quizAnswers', JSON.stringify(answers))
            localStorage.setItem('quizName', name)
            router.push('/quiz/results')
          }
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [isStarted, timeLeft, answers, name, router])

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  const handleSelect = useCallback(
    (optionValue: string, traits: Record<string, number>) => {
      if (isTransitioning) return

      setSelectedOption(optionValue)
      const newAnswers = { ...answers, [question.id]: traits }
      setAnswers(newAnswers)

      setIsTransitioning(true)
      setTimeout(() => {
        if (currentQ < totalQuestions - 1) {
          setDirection(1)
          setCurrentQ(currentQ + 1)
          setSelectedOption(null)
        } else {
          // Quiz complete
          localStorage.setItem('quizAnswers', JSON.stringify(newAnswers))
          localStorage.setItem('quizName', name)
          router.push('/quiz/results')
        }
        setIsTransitioning(false)
      }, 400)
    },
    [isTransitioning, answers, question, currentQ, totalQuestions, name, router]
  )

  const handleBack = () => {
    if (currentQ > 0 && !isTransitioning) {
      setDirection(-1)
      setCurrentQ(currentQ - 1)
      setSelectedOption(null)
    }
  }

  const handleStart = () => {
    if (name.trim()) {
      setIsStarted(true)
    }
  }

  // Intro screen
  if (!isStarted) {
    return (
      <main className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/15 rounded-full blur-3xl animate-float-delta" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-lg w-full mx-6"
        >
          <div className="glass-card rounded-3xl p-10 text-center">
            <div className="text-6xl mb-6">&#x1F9E0;</div>
            <h1 className="text-4xl font-bold mb-3">
              <span className="gradient-text">Team Workstyle</span>
            </h1>
            <h2 className="text-2xl font-light text-gray-300 mb-2">Quiz</h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              12 quick questions to discover how you work best. Takes about 5
              minutes. At the end you&apos;ll get a work-style profile to share
              with the team.
            </p>

            <div className="mb-8">
              <label className="block text-sm text-gray-400 mb-2 text-left">
                Your name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleStart()}
                placeholder="e.g. Alex"
                className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-600 focus:outline-none focus:border-pink-500/50 focus:bg-white/[0.07] transition-all text-lg"
                autoFocus
              />
            </div>

            <button
              onClick={handleStart}
              disabled={!name.trim()}
              className="btn-primary w-full text-lg py-4 rounded-xl disabled:opacity-30 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
            >
              Start Quiz
            </button>

            <p className="text-gray-600 text-sm mt-6">
              Each person takes the quiz separately, then compare results
            </p>
          </div>
        </motion.div>
      </main>
    )
  }

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 200 : -200, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -200 : 200, opacity: 0 }),
  }

  return (
    <main className="relative min-h-screen flex flex-col bg-black overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-purple-600/15 rounded-full blur-3xl animate-float-delta" />
      </div>

      {/* Top bar: progress + timer */}
      <div className="relative z-10 w-full px-6 pt-6">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-400">
              Question {currentQ + 1} of {totalQuestions}
            </span>
            <span
              className={`text-sm font-mono font-semibold ${
                timeLeft < 60 ? 'text-red-400 animate-pulse' : 'text-gray-400'
              }`}
            >
              {formatTime(timeLeft)}
            </span>
          </div>
          <div className="progress-bar-track">
            <div
              className="progress-bar-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Question area */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-6 py-8">
        <div className="max-w-2xl w-full">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={question.id}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              {/* Question */}
              <div className="mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 leading-tight">
                  {question.question}
                </h2>
                <p className="text-gray-400">{question.subtitle}</p>
              </div>

              {/* Options */}
              <div className="space-y-3">
                {question.options.map((option, idx) => {
                  const isSelected = selectedOption === option.value
                  const prevAnswer = answers[question.id]
                  const wasPreviouslySelected =
                    !selectedOption &&
                    prevAnswer &&
                    JSON.stringify(prevAnswer) ===
                      JSON.stringify(option.traits)

                  return (
                    <motion.button
                      key={option.value}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.06, duration: 0.3 }}
                      onClick={() => handleSelect(option.value, option.traits)}
                      className={`option-card w-full text-left flex items-center gap-4 ${
                        isSelected ? 'selected' : ''
                      } ${wasPreviouslySelected ? 'selected' : ''}`}
                    >
                      <span
                        className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                          isSelected || wasPreviouslySelected
                            ? 'bg-pink-500 text-white'
                            : 'bg-white/5 text-gray-400'
                        }`}
                      >
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="text-base sm:text-lg text-gray-200">
                        {option.label}
                      </span>
                    </motion.button>
                  )
                })}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Back button */}
          {currentQ > 0 && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={handleBack}
              className="mt-6 text-gray-500 hover:text-gray-300 transition-colors text-sm flex items-center gap-1"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Previous question
            </motion.button>
          )}
        </div>
      </div>

      {/* Name badge */}
      <div className="relative z-10 pb-6 text-center">
        <span className="text-gray-600 text-sm">
          Taking quiz as <span className="text-gray-400">{name}</span>
        </span>
      </div>
    </main>
  )
}
