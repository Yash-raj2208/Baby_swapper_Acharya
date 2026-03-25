'use client'

import { useRouter } from 'next/navigation'
import type { Baby } from '@/lib/baby-data'
import { X, Heart, Share2, Flag, Sparkles } from 'lucide-react'
import { useState } from 'react'

interface BabyModalProps {
  baby: Baby | null
  isOpen: boolean
  onClose: () => void
}

const SHARE_MESSAGES = [
  "Shared to 0 people. None of them care.",
  "Link copied! It leads nowhere.",
  "Shared to the void. The void didn't respond.",
  "Posted to social media (not really).",
]

const SAVE_MESSAGES = [
  "Saved! (To a database that doesn't exist)",
  "Added to favorites! (Which don't exist)",
  "Baby bookmarked! (In our imagination)",
  "Saved for later! (There is no later)",
]

const FLAG_MESSAGES = [
  "Reported! Our team will ignore this shortly.",
  "Flagged for review! (By no one)",
  "Thanks for the report! We'll file it under 'LOL'.",
  "Baby reported! Reason: Too fictional.",
]

export function BabyModal({ baby, isOpen, onClose }: BabyModalProps) {
  const router = useRouter()
  const [showMessage, setShowMessage] = useState<string | null>(null)
  const [isSaved, setIsSaved] = useState(false)
  
  if (!isOpen || !baby) return null

  const stars = '⭐'.repeat(baby.stars) + '☆'.repeat(5 - baby.stars)

  const handleSwapNow = () => {
    onClose()
    router.push(`/swap?babyId=${baby.id}`)
  }

  const handleShare = () => {
    const message = SHARE_MESSAGES[Math.floor(Math.random() * SHARE_MESSAGES.length)]
    setShowMessage(message)
    setTimeout(() => setShowMessage(null), 2000)
  }

  const handleSave = () => {
    setIsSaved(!isSaved)
    const message = SAVE_MESSAGES[Math.floor(Math.random() * SAVE_MESSAGES.length)]
    setShowMessage(message)
    setTimeout(() => setShowMessage(null), 2000)
  }

  const handleFlag = () => {
    const message = FLAG_MESSAGES[Math.floor(Math.random() * FLAG_MESSAGES.length)]
    setShowMessage(message)
    setTimeout(() => setShowMessage(null), 2000)
  }

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Toast Message */}
      {showMessage && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[60] px-6 py-3 rounded-xl bg-[var(--card)] border border-[var(--primary-gold)]/30 text-[var(--text)] text-sm font-medium shadow-2xl animate-float">
          {showMessage}
        </div>
      )}

      <div 
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[var(--dark)] rounded-3xl border border-white/10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Hero */}
        <div 
          className="relative h-48 flex items-center justify-center"
          style={{ background: baby.bg }}
        >
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/30 hover:bg-black/50 text-white transition-all hover:scale-110"
          >
            <X size={20} />
          </button>
          {baby.ribbon && (
            <span 
              className="absolute top-4 left-4 px-4 py-1.5 rounded-full text-sm font-bold text-white"
              style={{ backgroundColor: baby.rc }}
            >
              {baby.ribbon}
            </span>
          )}
          {/* Quick Action Buttons */}
          <div className="absolute bottom-4 right-4 flex gap-2">
            <button 
              onClick={handleSave}
              className={`p-2 rounded-full transition-all hover:scale-110 ${isSaved ? 'bg-[var(--pink)] text-white' : 'bg-black/30 hover:bg-black/50 text-white'}`}
            >
              <Heart size={18} fill={isSaved ? 'currentColor' : 'none'} />
            </button>
            <button 
              onClick={handleShare}
              className="p-2 rounded-full bg-black/30 hover:bg-black/50 text-white transition-all hover:scale-110"
            >
              <Share2 size={18} />
            </button>
            <button 
              onClick={handleFlag}
              className="p-2 rounded-full bg-black/30 hover:bg-black/50 text-white transition-all hover:scale-110"
            >
              <Flag size={18} />
            </button>
          </div>
          <span className="text-8xl animate-float">{baby.emoji}</span>
        </div>

        {/* Body */}
        <div className="p-6 flex flex-col gap-5">
          {/* Top Section */}
          <div className="flex items-start justify-between">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[var(--text)] gradient-text">
                {baby.name}
              </h2>
              <p className="text-sm text-[var(--muted)]">
                {baby.handle} · {stars}
              </p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--primary-gold)]/10 border border-[var(--primary-gold)]/30">
              <Sparkles size={14} className="text-[var(--primary-gold)]" />
              <span className="text-xs font-semibold text-[var(--primary-gold)]">AI Verified</span>
            </div>
          </div>

          <hr className="border-white/10" />

          {/* Bio Data */}
          <div>
            <h3 className="text-sm font-bold text-[var(--primary-gold)] mb-3">Bio Data (Keyword Matchable)</h3>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(baby.bio).map(([key, value]) => (
                <div key={key} className="flex flex-col p-3 rounded-xl bg-[var(--card)] border border-white/5 hover:border-[var(--primary-gold)]/30 transition-colors">
                  <span className="text-[10px] text-[var(--muted)] uppercase tracking-wider">{key}</span>
                  <span className="text-sm text-[var(--text)] font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interests Section */}
          {baby.interests && baby.interests.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-[var(--accent-teal)] mb-3">Interests</h3>
              <div className="flex flex-wrap gap-2">
                {baby.interests.map((interest, i) => (
                  <span 
                    key={i} 
                    className="px-3 py-1.5 rounded-full text-xs bg-[var(--accent-teal)]/10 text-[var(--accent-teal)] border border-[var(--accent-teal)]/30 hover:bg-[var(--accent-teal)]/20 transition-colors cursor-default"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Traits */}
          <div>
            <h3 className="text-sm font-bold text-[var(--purple)] mb-3">Traits</h3>
            <div className="flex flex-wrap gap-2">
              {baby.traits.map((trait, i) => (
                <span 
                  key={i} 
                  className="px-3 py-1.5 rounded-full text-xs bg-[var(--purple)]/10 text-[var(--purple)] border border-[var(--purple)]/30 hover:bg-[var(--purple)]/20 transition-colors cursor-default"
                >
                  {trait}
                </span>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div>
            <h3 className="text-sm font-bold text-[var(--sky)] mb-3">Stats</h3>
            <div className="flex flex-col gap-3">
              {baby.stats.map((stat, i) => (
                <div key={i} className="flex flex-col gap-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-[var(--muted)]">{stat.l}</span>
                    <span className="text-[var(--text)] font-semibold">{stat.v}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-[var(--card)] overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${stat.v}%`, backgroundColor: stat.c }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quote */}
          <div>
            <h3 className="text-sm font-bold text-[var(--orange)] mb-3">Baby Says</h3>
            <blockquote className="p-4 rounded-xl bg-[var(--card)] border-l-4 border-[var(--orange)] italic text-[var(--text)]">
              {baby.quote}
              <footer className="mt-2 text-xs text-[var(--muted)] not-italic">-- {baby.name}</footer>
            </blockquote>
          </div>

          {/* Memes */}
          <div>
            <h3 className="text-sm font-bold text-[var(--pink)] mb-3">Meme Moments</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {baby.memes.map((meme, i) => (
                <div 
                  key={i} 
                  className="flex flex-col items-center p-3 rounded-xl bg-[var(--card)] border border-white/5 hover:border-[var(--pink)]/30 hover:scale-105 transition-all cursor-default"
                >
                  <span className="text-2xl mb-1">{meme.e}</span>
                  <span className="text-[10px] text-center text-[var(--muted)]">{meme.c}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-sm font-bold text-[var(--lime)] mb-3">Certifications</h3>
            <div className="flex flex-wrap gap-2">
              {baby.certs.map((cert, i) => (
                <span 
                  key={i} 
                  className="px-3 py-1.5 rounded-full text-xs bg-[var(--lime)]/10 text-[var(--lime)] border border-[var(--lime)]/30 hover:bg-[var(--lime)]/20 transition-colors cursor-default"
                >
                  ✓ {cert}
                </span>
              ))}
            </div>
          </div>

          {/* CTAs */}
          <div className="flex gap-3 mt-4">
            <button
              onClick={handleSwapNow}
              className="btn-shine flex-1 py-3 rounded-xl bg-gradient-to-r from-[var(--primary-gold)] to-[var(--soft-coral)] text-[var(--dark)] font-bold flex items-center justify-center gap-2 transition-all hover:opacity-90 hover:scale-[1.02] active:scale-[0.98]"
            >
              <Sparkles size={18} />
              Swap Now
            </button>
            <button
              onClick={handleSave}
              className="px-6 py-3 rounded-xl bg-transparent border border-white/20 text-[var(--text)] font-bold flex items-center justify-center gap-2 hover:border-[var(--pink)] hover:text-[var(--pink)] transition-all"
            >
              <Heart size={18} fill={isSaved ? 'currentColor' : 'none'} />
              {isSaved ? 'Saved!' : 'Save for Later'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
