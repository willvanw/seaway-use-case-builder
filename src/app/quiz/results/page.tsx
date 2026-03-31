'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { calculateProfile, TraitScores, WorkProfile } from '@/lib/quizProfiles'
import Link from 'next/link'

const traitLabels: Record<string, { label: string; icon: string }> = {
  structured: { label: 'Structured', icon: '\u{1F4CB}' },
  flexible: { label: 'Flexible', icon: '\u{1F30A}' },
  solo: { label: 'Independent', icon: '\u{1F9D8}' },
  collaborative: { label: 'Collaborative', icon: '\u{1F91D}' },
  visual: { label: 'Visual', icon: '\u{1F3A8}' },
  verbal: { label: 'Verbal', icon: '\u{1F4AC}' },
  big_picture: { label: 'Big Picture', icon: '\u{1F30D}' },
  detail_oriented: { label: 'Detail-Oriented', icon: '\u{1F50E}' },
  fast_paced: { label: 'Fast-Paced', icon: '\u26A1' },
  methodical: { label: 'Methodical', icon: '\u{1F9E9}' },
}

// Pair traits as spectrums
const spectrums: [keyof TraitScores, keyof TraitScores][] = [
  ['structured', 'flexible'],
  ['solo', 'collaborative'],
  ['visual', 'verbal'],
  ['big_picture', 'detail_oriented'],
  ['fast_paced', 'methodical'],
]

export default function ResultsPage() {
  const router = useRouter()
  const [result, setResult] = useState<{
    primary: WorkProfile
    secondary: WorkProfile
    traits: TraitScores
  } | null>(null)
  const [name, setName] = useState('')
  const [showDetails, setShowDetails] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('quizAnswers')
    const storedName = localStorage.getItem('quizName')
    if (!stored) {
      router.push('/quiz')
      return
    }
    const answers = JSON.parse(stored)
    setResult(calculateProfile(answers))
    setName(storedName || 'Team Member')
  }, [router])

  const handleRetake = () => {
    localStorage.removeItem('quizAnswers')
    localStorage.removeItem('quizName')
    router.push('/quiz')
  }

  if (!result) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-black">
        <div className="flex gap-2">
          <div className="loading-dot animate-dot-pulse" />
          <div className="loading-dot animate-dot-pulse" style={{ animationDelay: '0.2s' }} />
          <div className="loading-dot animate-dot-pulse" style={{ animationDelay: '0.4s' }} />
        </div>
      </main>
    )
  }

  const { primary, secondary, traits } = result
  const maxTrait = Math.max(...Object.values(traits), 1)

  return (
    <main className="relative min-h-screen bg-black overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/15 rounded-full blur-3xl animate-float-delta" />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl animate-float-gamma" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-6 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <p className="text-gray-400 text-sm uppercase tracking-widest mb-2">
            Results for
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-1">
            {name}
          </h1>
        </motion.div>

        {/* Primary Profile Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card rounded-3xl p-8 sm:p-10 mb-6"
        >
          <div className="text-center mb-6">
            <div className="text-6xl mb-4">{primary.emoji}</div>
            <p className="text-sm uppercase tracking-widest text-gray-500 mb-1">
              Your primary workstyle
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold">
              <span
                className={`bg-gradient-to-r ${primary.gradient} bg-clip-text text-transparent`}
              >
                {primary.name}
              </span>
            </h2>
            <p className="text-gray-400 mt-2 text-lg">{primary.tagline}</p>
          </div>

          <p className="text-gray-300 leading-relaxed text-center mb-8">
            {primary.description}
          </p>

          {/* Strengths */}
          <div className="mb-8">
            <h3 className="text-sm uppercase tracking-widest text-gray-500 mb-4">
              Your superpowers
            </h3>
            <div className="space-y-3">
              {primary.strengths.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center mt-0.5">
                    <svg className="w-3.5 h-3.5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className="text-gray-300">{s}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Watch-outs */}
          <div className="mb-8">
            <h3 className="text-sm uppercase tracking-widest text-gray-500 mb-4">
              Things to watch
            </h3>
            <div className="space-y-3">
              {primary.watchOuts.map((w, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center mt-0.5">
                    <svg className="w-3.5 h-3.5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01" />
                    </svg>
                  </span>
                  <span className="text-gray-300">{w}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Best paired with */}
          <div className="rounded-2xl bg-white/[0.03] border border-white/5 p-5">
            <h3 className="text-sm uppercase tracking-widest text-gray-500 mb-2">
              Best paired with
            </h3>
            <p className="text-gray-300">{primary.bestWith}</p>
          </div>
        </motion.div>

        {/* Secondary Profile */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card rounded-3xl p-6 sm:p-8 mb-6"
        >
          <div className="flex items-center gap-4 mb-3">
            <span className="text-4xl">{secondary.emoji}</span>
            <div>
              <p className="text-xs uppercase tracking-widest text-gray-500">
                Secondary style
              </p>
              <h3 className="text-xl font-bold">
                <span className={`bg-gradient-to-r ${secondary.gradient} bg-clip-text text-transparent`}>
                  {secondary.name}
                </span>
              </h3>
            </div>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            {secondary.tagline} — this is your backup mode. When your primary
            style doesn&apos;t fit the situation, you naturally shift here.
          </p>
        </motion.div>

        {/* Trait Spectrums */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-card rounded-3xl p-6 sm:p-8 mb-6"
        >
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="w-full flex items-center justify-between"
          >
            <h3 className="text-sm uppercase tracking-widest text-gray-500">
              Your trait breakdown
            </h3>
            <svg
              className={`w-5 h-5 text-gray-500 transition-transform ${
                showDetails ? 'rotate-180' : ''
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          <AnimatePresenceWrapper show={showDetails}>
            <div className="mt-6 space-y-5">
              {spectrums.map(([left, right]) => {
                const leftVal = traits[left]
                const rightVal = traits[right]
                const total = leftVal + rightVal || 1
                const leftPct = (leftVal / total) * 100

                return (
                  <div key={`${left}-${right}`}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-300">
                        {traitLabels[left].icon} {traitLabels[left].label}
                      </span>
                      <span className="text-gray-300">
                        {traitLabels[right].label} {traitLabels[right].icon}
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        initial={{ width: '50%' }}
                        animate={{ width: `${leftPct}%` }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="h-full rounded-full"
                        style={{
                          background: `linear-gradient(90deg, ${primary.color}, rgba(255,255,255,0.15))`,
                        }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </AnimatePresenceWrapper>
        </motion.div>

        {/* Top Traits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="glass-card rounded-3xl p-6 sm:p-8 mb-10"
        >
          <h3 className="text-sm uppercase tracking-widest text-gray-500 mb-5">
            Strongest traits
          </h3>
          <div className="space-y-3">
            {Object.entries(traits)
              .sort(([, a], [, b]) => b - a)
              .slice(0, 5)
              .map(([trait, score], i) => (
                <div key={trait} className="flex items-center gap-3">
                  <span className="text-lg w-8 text-center">
                    {traitLabels[trait]?.icon}
                  </span>
                  <span className="text-sm text-gray-400 w-28">
                    {traitLabels[trait]?.label}
                  </span>
                  <div className="flex-1 h-2 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(score / maxTrait) * 100}%` }}
                      transition={{ duration: 0.6, delay: 0.8 + i * 0.1 }}
                      className="h-full rounded-full bg-gradient-to-r from-pink-500 to-pink-400"
                    />
                  </div>
                  <span className="text-sm text-gray-500 w-6 text-right">
                    {score}
                  </span>
                </div>
              ))}
          </div>
        </motion.div>

        {/* Discussion prompts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="glass-card rounded-3xl p-6 sm:p-8 mb-10"
        >
          <h3 className="text-sm uppercase tracking-widest text-gray-500 mb-5">
            Team discussion starters
          </h3>
          <div className="space-y-4">
            {[
              "What surprised you about your profile? What felt spot on?",
              "How do your profiles complement each other? Where might friction arise?",
              "What's one thing your teammates should know about how you work best?",
              "Based on your profiles, how should you divide up different types of work?",
              "What's one accommodation you'd appreciate from the team?",
            ].map((prompt, i) => (
              <div
                key={i}
                className="flex items-start gap-3 text-gray-300"
              >
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-pink-500/20 flex items-center justify-center text-xs font-semibold text-pink-400 mt-0.5">
                  {i + 1}
                </span>
                <span>{prompt}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <button onClick={handleRetake} className="btn-primary px-8 py-4 rounded-xl text-base">
            Next person&apos;s turn
          </button>
          <Link href="/quiz" className="btn-secondary px-8 py-4 rounded-xl text-base text-center">
            Back to start
          </Link>
        </motion.div>

        <p className="text-center text-gray-600 text-sm mt-8 mb-4">
          Compare your profiles side-by-side for the best discussion
        </p>
      </div>
    </main>
  )
}

// Simple wrapper for expand/collapse animation
function AnimatePresenceWrapper({
  show,
  children,
}: {
  show: boolean
  children: React.ReactNode
}) {
  if (!show) return null
  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  )
}
