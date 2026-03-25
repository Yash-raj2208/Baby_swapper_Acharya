'use client'

import { useState, useCallback, useEffect } from 'react'
import { BABY_PROFILES, BEHAVIOR_KEYWORDS, EXPECTATION_KEYWORDS, type Baby } from '@/lib/baby-data'
import { BabyCard } from './baby-card'
import { BabyModal } from './baby-modal'
import { CustomizeKeywords } from './customize-keywords'
import { Zap, RefreshCw, Sparkles } from 'lucide-react'

type OptimizerState = 'form' | 'loading' | 'result'

const LOADING_STEPS = [
  'Scanning baby database...',
  'Consulting 47 grandmothers...',
  'Checking astrology alignment...',
  'Running 10,000 simulations...',
  'Applying AI baby patch v2.3.1...',
  'Reversing entropy...',
]

export function Optimizer() {
  const [state, setState] = useState<OptimizerState>('form')
  const [selectedBehaviors, setSelectedBehaviors] = useState<string[]>([])
  const [selectedExpectations, setSelectedExpectations] = useState<string[]>([])
  const [customKeywords, setCustomKeywords] = useState<string[]>([])
  const [progress, setProgress] = useState(0)
  const [currentStep, setCurrentStep] = useState(0)
  const [matchedBabies, setMatchedBabies] = useState<Baby[]>([])
  const [selectedBaby, setSelectedBaby] = useState<Baby | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const toggleBehavior = (label: string) => {
    setSelectedBehaviors((prev) =>
      prev.includes(label) ? prev.filter((b) => b !== label) : [...prev, label]
    )
  }

  const toggleExpectation = (label: string) => {
    setSelectedExpectations((prev) =>
      prev.includes(label) ? prev.filter((e) => e !== label) : [...prev, label]
    )
  }

  // AI-powered matching algorithm - searches bios, tags, traits, interests, and name
  const matchBabies = useCallback(() => {
    const allKeywords = [...selectedBehaviors, ...selectedExpectations, ...customKeywords].map((k) =>
      k.toLowerCase()
    )

    if (allKeywords.length === 0) {
      // Random selection if no keywords
      return [...BABY_PROFILES].sort(() => Math.random() - 0.5).slice(0, 4)
    }

    // Score each baby based on keyword matches
    const scoredBabies = BABY_PROFILES.map((baby) => {
      let score = 0

      // Check bio keys AND values
      Object.entries(baby.bio).forEach(([key, value]) => {
        allKeywords.forEach((keyword) => {
          const keyLower = key.toLowerCase()
          const valueLower = value.toLowerCase()
          
          if (valueLower.includes(keyword)) {
            score += 10
          }
          if (keyLower.includes(keyword)) {
            score += 5
          }
        })
      })

      // Check tags
      baby.tags.forEach((tag) => {
        allKeywords.forEach((keyword) => {
          if (tag.toLowerCase().includes(keyword) || keyword.includes(tag.toLowerCase())) {
            score += 7
          }
        })
      })

      // Check traits
      baby.traits.forEach((trait) => {
        allKeywords.forEach((keyword) => {
          if (trait.toLowerCase().includes(keyword) || keyword.includes(trait.toLowerCase())) {
            score += 5
          }
        })
      })

      // Check interests (customized matching)
      if (baby.interests) {
        baby.interests.forEach((interest) => {
          allKeywords.forEach((keyword) => {
            if (interest.toLowerCase().includes(keyword) || keyword.includes(interest.toLowerCase())) {
              score += 12 // Higher weight for interest matches
            }
          })
        })
      }

      // Check name
      allKeywords.forEach((keyword) => {
        if (baby.name.toLowerCase().includes(keyword)) {
          score += 8
        }
      })

      // Check quote
      allKeywords.forEach((keyword) => {
        if (baby.quote.toLowerCase().includes(keyword)) {
          score += 3
        }
      })

      // Special keyword matching
      allKeywords.forEach((keyword) => {
        if (keyword.includes('sleep') || keyword.includes('quiet') || keyword.includes('silent') || keyword.includes('peaceful')) {
          if (baby.name.includes('Sleeper') || baby.tags.some((t) => t.toLowerCase().includes('sleep'))) {
            score += 15
          }
          if (baby.name.includes('Serena')) {
            score += 10
          }
        }
        if (keyword.includes('cod') || keyword.includes('tech') || keyword.includes('genius') || keyword.includes('prodig') || keyword.includes('smart')) {
          if (baby.name.includes('Kernel') || baby.name.includes('Einstein') || baby.name.includes('Prodigy')) {
            score += 15
          }
        }
        if (keyword.includes('calm') || keyword.includes('zen') || keyword.includes('vibe') || keyword.includes('chill') || keyword.includes('relax')) {
          if (baby.name.includes('Serena') || baby.name.includes('Sleeper')) {
            score += 15
          }
        }
        if (keyword.includes('music') || keyword.includes('artist') || keyword.includes('creativ') || keyword.includes('art')) {
          if (baby.name.includes('Chaos')) {
            score += 15
          }
        }
        if (keyword.includes('food') || keyword.includes('eat') || keyword.includes('picky') || keyword.includes('diet')) {
          if (baby.name.includes('Picky')) {
            score += 15
          }
        }
        if (keyword.includes('cry') || keyword.includes('loud') || keyword.includes('noise') || keyword.includes('scream')) {
          if (baby.name.includes('Maximus') || baby.name.includes('Chaos')) {
            score += 15
          }
        }
        if (keyword.includes('energy') || keyword.includes('chaos') || keyword.includes('active') || keyword.includes('hyper')) {
          if (baby.name.includes('Maximus') || baby.name.includes('Chaos')) {
            score += 15
          }
        }
        if (keyword.includes('independent') || keyword.includes('low maintenance') || keyword.includes('easy')) {
          if (baby.name.includes('Sleeper')) {
            score += 15
          }
        }
      })

      return { baby, score }
    })

    return scoredBabies
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map((s) => s.baby)
  }, [selectedBehaviors, selectedExpectations, customKeywords])

  const runOptimization = () => {
    setState('loading')
    setProgress(0)
    setCurrentStep(0)

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setMatchedBabies(matchBabies())
          setState('result')
          return 100
        }
        return prev + 2
      })
    }, 80)
  }

  const resetOptimizer = () => {
    setState('form')
    setProgress(0)
    setCurrentStep(0)
    setMatchedBabies([])
  }

  const openProfile = (id: number) => {
    setSelectedBaby(BABY_PROFILES.find((b) => b.id === id) || null)
    setIsModalOpen(true)
  }

  useEffect(() => {
    if (state === 'loading') {
      const stepIndex = Math.floor((progress / 100) * LOADING_STEPS.length)
      setCurrentStep(Math.min(stepIndex, LOADING_STEPS.length - 1))
    }
  }, [progress, state])

  return (
    <>
      <div className="relative p-6 rounded-3xl bg-[var(--card)] border-2 border-white/10 overflow-hidden rainbow-border">
        {/* Gradient top border */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--neon-pink)] via-[var(--neon-cyan)] to-[var(--neon-green)]" />

        {/* Form State */}
        {state === 'form' && (
          <>
            {/* Header */}
            <div className="flex items-center gap-2 text-xs text-[var(--muted)] mb-6">
              <span className="px-2 py-1.5 rounded-full bg-[var(--neon-pink)]/20 text-[var(--neon-pink)] font-bold border border-[var(--neon-pink)]/50">GPT-Baby-4 Active</span>
              <span>•</span>
              <span className="text-[var(--neon-cyan)]">Neural baby matrix: ONLINE</span>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {/* Behavior Keywords */}
              <div className="p-5 rounded-2xl bg-[var(--dark-2)] border-2 border-white/5 hover:border-[var(--neon-cyan)]/30 transition-all">
                <h3 className="font-serif text-lg font-bold text-white mb-4">
                  What your baby actually does
                </h3>
                <div className="flex flex-wrap gap-2">
                  {BEHAVIOR_KEYWORDS.map((kw) => (
                    <button
                      key={kw.label}
                      onClick={() => toggleBehavior(kw.label)}
                      className={`hover-bounce px-3 py-2 rounded-full text-sm border-2 transition-all cursor-pointer ${
                        selectedBehaviors.includes(kw.label)
                          ? 'bg-[var(--neon-cyan)] text-[var(--dark)] border-[var(--neon-cyan)] font-bold'
                          : 'bg-[var(--card)] text-white border-white/10 hover:border-[var(--neon-cyan)]'
                      }`}
                    >
                      {kw.icon} {kw.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Expectation Keywords */}
              <div className="p-5 rounded-2xl bg-[var(--dark-2)] border-2 border-white/5 hover:border-[var(--neon-pink)]/30 transition-all">
                <h3 className="font-serif text-lg font-bold text-white mb-4">
                  What you actually expect
                </h3>
                <div className="flex flex-wrap gap-2">
                  {EXPECTATION_KEYWORDS.map((kw) => (
                    <button
                      key={kw.label}
                      onClick={() => toggleExpectation(kw.label)}
                      className={`hover-bounce px-3 py-2 rounded-full text-sm border-2 transition-all cursor-pointer ${
                        selectedExpectations.includes(kw.label)
                          ? 'bg-[var(--neon-pink)] text-white border-[var(--neon-pink)] font-bold'
                          : 'bg-[var(--card)] text-white border-white/10 hover:border-[var(--neon-pink)]'
                      }`}
                    >
                      {kw.icon} {kw.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* CUSTOMIZE KEYWORDS */}
            <CustomizeKeywords
              customKeywords={customKeywords}
              setCustomKeywords={setCustomKeywords}
              onApplyFilter={runOptimization}
            />

            {/* Optimize Button */}
            <div className="mt-6 flex justify-center">
              <button
                onClick={runOptimization}
                className="btn-shine hover-pop px-8 py-4 rounded-full bg-gradient-to-r from-[var(--neon-pink)] via-[var(--neon-purple)] to-[var(--neon-cyan)] text-white font-black text-lg flex items-center gap-3 transition-all cursor-pointer neon-glow"
              >
                <Zap size={20} />
                Optimize Baby
              </button>
            </div>
          </>
        )}

        {/* Loading State */}
        {state === 'loading' && (
          <div className="flex flex-col items-center justify-center py-12">
            <span className="text-7xl mb-6 animate-float">🧠</span>
            <div className="text-center mb-8">
              <h3 className="font-serif text-2xl font-bold text-white mb-2 gradient-text">
                Running 10,000 simulations
              </h3>
              <p className="text-[var(--neon-cyan)] font-bold neon-text">Consulting the Baby Matrix</p>
              <p className="text-sm text-[var(--muted)] mt-2">
                Please wait. Or don't. Doesn't matter.
              </p>
            </div>

            <div className="w-full max-w-md mb-6">
              {LOADING_STEPS.map((step, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-2 py-2 text-sm transition-all ${
                    i <= currentStep ? 'text-[var(--neon-green)]' : 'text-[var(--muted)]'
                  }`}
                >
                  <span className={i <= currentStep ? 'opacity-100' : 'opacity-30'}>
                    {i < currentStep ? '✓' : i === currentStep ? '⏳' : '○'}
                  </span>
                  {step}
                </div>
              ))}
            </div>

            <div className="w-full max-w-md">
              <div className="flex justify-between text-xs text-[var(--muted)] mb-2">
                <span>Progress</span>
                <span className="text-[var(--neon-cyan)] font-bold">{progress}%</span>
              </div>
              <div className="h-4 rounded-full bg-[var(--dark-2)] overflow-hidden">
                <div
                  className="h-full rounded-full progress-gradient transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Result State */}
        {state === 'result' && (
          <div className="flex flex-col items-center">
            <span className="text-7xl mb-4 animate-float">😐</span>
            <div className="text-center mb-8">
              <h3 className="font-serif text-3xl font-bold gradient-text mb-2">
                Optimization Complete!
              </h3>
              <p className="text-[var(--muted)]">Our AI has processed your expectations.</p>
              <p className="text-[var(--neon-cyan)] font-bold mt-2">
                AI Insight: Your baby remains unchanged.
                {customKeywords.length > 0 && (
                  <>
                    <br />
                    <span className="text-sm text-[var(--muted)]">
                      Custom requirements processed: {customKeywords.join(', ')}
                    </span>
                  </>
                )}
              </p>
            </div>

            {/* Matched Babies */}
            <div className="w-full">
              <div className="text-center mb-6">
                <span className="px-3 py-1 rounded-full text-xs bg-[var(--primary-gold)]/10 text-[var(--primary-gold)] font-semibold">
                  AI-Matched
                </span>
                <h4 className="font-serif text-xl font-bold text-[var(--text)] mt-2">
                  Your Optimized Candidates Are Ready
                </h4>
                <p className="text-sm text-[var(--muted)]">
                  {customKeywords.length > 0
                    ? `Filtered based on: ${customKeywords.slice(0, 3).join(', ')}${customKeywords.length > 3 ? '...' : ''}`
                    : 'None of these are real. Click Open Profile to investigate each one.'}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {matchedBabies.map((baby) => (
                  <BabyCard key={baby.id} baby={baby} onOpenProfile={openProfile} showInterestMatch />
                ))}
              </div>
            </div>

            <div className="flex gap-4 mt-8 flex-wrap justify-center">
              <button
                onClick={resetOptimizer}
                className="btn-shine px-6 py-3 rounded-full bg-[var(--card)] text-white font-bold flex items-center gap-2 border-2 border-white/10 hover:border-[var(--neon-cyan)] transition-all cursor-pointer hover-pop"
              >
                <RefreshCw size={18} />
                Try Again
              </button>
              <button
                onClick={() => alert("Excellent choice! Your acceptance changes nothing.")}
                className="btn-shine px-6 py-3 rounded-full bg-gradient-to-r from-[var(--neon-pink)] to-[var(--neon-cyan)] text-white font-bold flex items-center gap-2 transition-all hover:opacity-90 cursor-pointer hover-pop neon-glow"
              >
                <Sparkles size={18} />
                I Accept My Fate
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Profile Modal */}
      <BabyModal baby={selectedBaby} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}
