'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import Link from 'next/link'

interface ShapeConfig {
  id: number
  x: number
  y: number
  size: number
  color: string
  blur: string
  opacity: number
  speed: number
  shape: 'circle' | 'square' | 'diamond'
  floatClass: string
}

const SHAPES: ShapeConfig[] = [
  { id: 1, x: 8, y: 10, size: 320, color: 'bg-pink-600', blur: 'blur-3xl', opacity: 0.22, speed: 0.04, shape: 'circle', floatClass: 'animate-float' },
  { id: 2, x: 75, y: 15, size: 280, color: 'bg-purple-600', blur: 'blur-3xl', opacity: 0.18, speed: 0.03, shape: 'circle', floatClass: 'animate-float-delta' },
  { id: 3, x: 35, y: 70, size: 260, color: 'bg-pink-500', blur: 'blur-3xl', opacity: 0.15, speed: 0.05, shape: 'circle', floatClass: 'animate-float-gamma' },
  { id: 4, x: 60, y: 30, size: 380, color: 'bg-gradient-to-br from-pink-500/30 to-transparent', blur: 'blur-2xl', opacity: 0.25, speed: 0.02, shape: 'square', floatClass: 'animate-morph' },
  { id: 5, x: 20, y: 45, size: 120, color: 'bg-pink-400', blur: 'blur-2xl', opacity: 0.12, speed: 0.06, shape: 'circle', floatClass: 'animate-float' },
  { id: 6, x: 85, y: 55, size: 160, color: 'bg-purple-500', blur: 'blur-2xl', opacity: 0.1, speed: 0.05, shape: 'diamond', floatClass: 'animate-float-delta' },
  { id: 7, x: 50, y: 8, size: 90, color: 'bg-pink-300', blur: 'blur-xl', opacity: 0.14, speed: 0.07, shape: 'circle', floatClass: 'animate-float-gamma' },
  { id: 8, x: 15, y: 80, size: 200, color: 'bg-purple-400', blur: 'blur-3xl', opacity: 0.08, speed: 0.03, shape: 'square', floatClass: 'animate-morph' },
  { id: 9, x: 70, y: 75, size: 70, color: 'bg-pink-500', blur: 'blur-lg', opacity: 0.16, speed: 0.08, shape: 'circle', floatClass: 'animate-float' },
  { id: 10, x: 45, y: 40, size: 140, color: 'bg-fuchsia-500', blur: 'blur-2xl', opacity: 0.1, speed: 0.04, shape: 'diamond', floatClass: 'animate-float-delta' },
]

export default function Home() {
  const [isVisible, setIsVisible] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 })
  const rafRef = useRef<number>(0)
  const mouseRef = useRef({ x: 0, y: 0 })
  const currentOffset = useRef({ x: 0, y: 0 })

  const animateShapes = useCallback(() => {
    // Smooth lerp toward target mouse position
    currentOffset.current.x += (mouseRef.current.x - currentOffset.current.x) * 0.08
    currentOffset.current.y += (mouseRef.current.y - currentOffset.current.y) * 0.08
    setMouseOffset({ x: currentOffset.current.x, y: currentOffset.current.y })
    rafRef.current = requestAnimationFrame(animateShapes)
  }, [])

  useEffect(() => {
    setIsVisible(true)

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    const handleMouseMove = (e: MouseEvent) => {
      // Normalize to -1..1 range from center of viewport
      const nx = (e.clientX / window.innerWidth - 0.5) * 2
      const ny = (e.clientY / window.innerHeight - 0.5) * 2
      mouseRef.current = { x: nx, y: ny }
    }

    window.addEventListener('scroll', handleScroll)
    window.addEventListener('mousemove', handleMouseMove)
    rafRef.current = requestAnimationFrame(animateShapes)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(rafRef.current)
    }
  }, [animateShapes])

  return (
    <main className="relative w-full overflow-hidden bg-black">
      {/* Animated Background — mouse-reactive shapes */}
      <div className="fixed inset-0 z-0">
        {/* Dark gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-slate-900 to-black" />

        {/* Interactive geometric shapes */}
        {SHAPES.map((s) => {
          const dx = mouseOffset.x * s.speed * 800
          const dy = mouseOffset.y * s.speed * 800
          const borderRadius = s.shape === 'circle' ? '9999px' : s.shape === 'diamond' ? '24px' : '24px'
          const rotation = s.shape === 'diamond' ? `rotate(45deg)` : 'none'

          return (
            <div
              key={s.id}
              className={`absolute mix-blend-screen filter ${s.blur} ${s.color} ${s.floatClass} transition-none will-change-transform`}
              style={{
                left: `${s.x}%`,
                top: `${s.y}%`,
                width: s.size,
                height: s.size,
                opacity: s.opacity,
                borderRadius,
                transform: `translate(${dx}px, ${dy}px) ${rotation}`,
              }}
            />
          )
        })}
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <div className="min-h-screen flex flex-col items-center justify-center px-6 pt-20 pb-20">
          {/* Seaway Wordmark and Tagline */}
          <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className="mb-6 animate-fade-up">
              <h1 className="text-7xl sm:text-8xl font-bold tracking-tighter mb-4">
                <span className="gradient-text">Seaway</span>
              </h1>
              <p className="text-2xl sm:text-3xl font-light text-gray-300 mb-2 animate-fade-up delay-1">
                Use Case Guide
              </p>
            </div>

            {/* Subtitle */}
            <div className="max-w-2xl mx-auto mb-12 animate-fade-up delay-2">
              <p className="text-lg sm:text-xl text-gray-400 leading-relaxed">
                Discover AI use cases tailored to your business. Powered by a 30-solution intelligence library, scored across value, risk, and complexity.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="animate-fade-up delay-3 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/assess"
                className="inline-block btn-primary text-lg px-10 py-5 rounded-2xl font-semibold hover:shadow-2xl transform transition-all duration-300"
              >
                Begin Assessment
              </Link>
              <Link
                href="/quiz"
                className="inline-block btn-secondary text-lg px-10 py-5 rounded-2xl font-semibold"
              >
                Team Workstyle Quiz
              </Link>
            </div>

            {/* Decorative element */}
            <div className="mt-16 animate-scale-pulse">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full border border-pink-500/30 animate-glow">
                <div className="w-3 h-3 bg-pink-500 rounded-full" />
              </div>
            </div>
          </div>
        </div>

        {/* How It Works Section */}
        <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24">
          <div className="max-w-5xl mx-auto w-full">
            {/* Section Title */}
            <div className="text-center mb-20">
              <h2 className="text-5xl sm:text-6xl font-bold mb-6">
                <span className="gradient-text">How It Works</span>
              </h2>
              <p className="text-gray-400 text-lg">
                Get personalized AI use case recommendations in just a few minutes
              </p>
            </div>

            {/* Steps Grid */}
            <div className="grid md:grid-cols-3 gap-8 md:gap-6">
              {/* Step 1 */}
              <div className="group animate-fade-up delay-1">
                <div className="glass-card-hover p-8 rounded-2xl h-full">
                  <div className="mb-6 flex items-center justify-center">
                    <div className="relative w-16 h-16">
                      <div className="absolute inset-0 bg-gradient-to-br from-pink-500 to-pink-600 rounded-full opacity-20 group-hover:opacity-30 transition-opacity" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-3xl font-bold gradient-text">1</span>
                      </div>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-center mb-4">Answer 10 Questions</h3>
                  <p className="text-gray-400 text-center">
                    Quick strategic questions about your business line, workflows, pain points, and AI readiness.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="group animate-fade-up delay-2">
                <div className="glass-card-hover p-8 rounded-2xl h-full">
                  <div className="mb-6 flex items-center justify-center">
                    <div className="relative w-16 h-16">
                      <div className="absolute inset-0 bg-gradient-to-br from-pink-500 to-pink-600 rounded-full opacity-20 group-hover:opacity-30 transition-opacity" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-3xl font-bold gradient-text">2</span>
                      </div>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-center mb-4">Our Engine Matches</h3>
                  <p className="text-gray-400 text-center">
                    Our engine matches your profile against 30 agency-specific AI solutions, evaluating fit and impact.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="group animate-fade-up delay-3">
                <div className="glass-card-hover p-8 rounded-2xl h-full">
                  <div className="mb-6 flex items-center justify-center">
                    <div className="relative w-16 h-16">
                      <div className="absolute inset-0 bg-gradient-to-br from-pink-500 to-pink-600 rounded-full opacity-20 group-hover:opacity-30 transition-opacity" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-3xl font-bold gradient-text">3</span>
                      </div>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-center mb-4">Unlock Recommendations</h3>
                  <p className="text-gray-400 text-center">
                    Receive 5 tailored recommendations with implementation details, ownership angles, and build routes.
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="mt-20 flex justify-center animate-fade-up delay-4">
              <Link
                href="/assess"
                className="inline-block btn-secondary text-lg px-10 py-5 rounded-2xl font-semibold"
              >
                Start Your Assessment
              </Link>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="relative border-t border-white/5 bg-black/40 backdrop-blur-md py-12">
          <div className="max-w-6xl mx-auto px-6 flex flex-col items-center gap-4">
            <p className="text-gray-500">
              Powered by advanced AI assessment technology
            </p>
            <a
              href="https://www.linkedin.com/in/willvanw/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-gray-500 hover:text-pink-500 transition-colors text-sm"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              Who made this?
            </a>
            <p className="text-gray-600 text-sm">
              © 2026 Seaway. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </main>
  )
}
