'use client'

import { useState } from 'react'
import Image from 'next/image'
import type { Baby } from '@/lib/baby-data'

interface BabyCardProps {
  baby: Baby
  onOpenProfile: (id: number) => void
  showInterestMatch?: boolean
}

export function BabyCard({ baby, onOpenProfile, showInterestMatch }: BabyCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [clickCount, setClickCount] = useState(0)
  const stars = '⭐'.repeat(baby.stars) + '☆'.repeat(5 - baby.stars)

  const handleEmojiClick = () => {
    setClickCount(prev => prev + 1)
  }

  return (
    <div 
      className="card-hover group relative bg-[var(--card)] rounded-2xl overflow-hidden border-2 border-white/10 hover:border-[var(--neon-pink)]/50 transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Neon glow on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--neon-pink)]/0 via-transparent to-[var(--neon-cyan)]/0 group-hover:from-[var(--neon-pink)]/10 group-hover:to-[var(--neon-cyan)]/10 transition-all duration-500 pointer-events-none" />
      
      {/* Hero Section */}
      <div 
        className="relative h-44 flex items-center justify-center overflow-hidden"
        style={{ background: baby.bg }}
      >
        {/* Animated background lines */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_45%,var(--neon-pink)_50%,transparent_55%)] bg-[length:20px_20px] animate-[gradient-shift_3s_linear_infinite]" />
        </div>
        
        {baby.ribbon && (
          <span 
            className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-black text-white animate-pulse z-10"
            style={{ backgroundColor: baby.rc }}
          >
            {baby.ribbon}
          </span>
        )}
        <span className="absolute top-3 left-3 px-2 py-1 rounded-md text-[10px] font-bold bg-[var(--neon-cyan)]/20 text-[var(--neon-cyan)] border border-[var(--neon-cyan)]/30 z-10">
          AI MATCH
        </span>

        {/* Show GIF if available, otherwise emoji */}
        {baby.gifUrl ? (
          <div className={`relative w-28 h-28 rounded-xl overflow-hidden gif-frame transition-transform duration-300 ${isHovered ? 'scale-110' : 'scale-100'}`}>
            <Image 
              src={baby.gifUrl} 
              alt={baby.name}
              width={112}
              height={112}
              className="w-full h-full object-cover"
              unoptimized
            />
          </div>
        ) : (
          <button 
            onClick={handleEmojiClick}
            className={`text-7xl cursor-pointer transition-all duration-300 ${
              isHovered ? 'scale-125 hover-wiggle' : 'scale-100'
            } ${clickCount > 5 ? 'animate-float' : ''}`}
          >
            {baby.emoji}
          </button>
        )}

        {/* Click counter easter egg */}
        {clickCount > 0 && !baby.gifUrl && (
          <span className="absolute bottom-2 right-2 text-[10px] px-2 py-0.5 rounded-full bg-[var(--neon-yellow)]/20 text-[var(--neon-yellow)] font-bold">
            Clicks: {clickCount}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="relative p-5 flex flex-col gap-3">
        <h3 className="font-serif text-lg font-bold text-white group-hover:text-[var(--neon-pink)] transition-colors">
          {baby.name}
        </h3>
        <p className="text-xs text-[var(--muted)]">
          {baby.handle} · Age {baby.age}
        </p>

        {/* Interest Match Indicator */}
        {showInterestMatch && baby.interests && baby.interests.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-1">
            <span className="text-[10px] text-[var(--neon-green)] font-bold">Interests:</span>
            {baby.interests.slice(0, 2).map((interest, i) => (
              <span 
                key={i} 
                className="text-[10px] px-2 py-0.5 rounded-full bg-[var(--neon-green)]/10 text-[var(--neon-green)] border border-[var(--neon-green)]/20 hover-pop cursor-default"
              >
                {interest}
              </span>
            ))}
          </div>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {baby.tags.slice(0, 3).map((tag, i) => (
            <span
              key={i}
              className="text-[10px] px-2 py-1 rounded-full bg-white/5 text-[var(--muted)] border border-white/10 hover:bg-[var(--neon-cyan)]/10 hover:text-[var(--neon-cyan)] hover:border-[var(--neon-cyan)]/30 transition-all cursor-default"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Stars */}
        <div className="flex items-center gap-2">
          <span className="text-sm">{stars}</span>
          <span className="text-[10px] text-[var(--muted)] italic">{baby.sn}</span>
        </div>

        {/* Price tag */}
        <div className="flex items-center justify-between">
          <span className="text-sm font-black text-[var(--neon-yellow)]">{baby.price}</span>
          <span className="text-[10px] text-[var(--muted)] px-2 py-0.5 rounded bg-white/5">{baby.bt}</span>
        </div>

        {/* CTA */}
        <button
          onClick={() => onOpenProfile(baby.id)}
          className="btn-shine w-full py-3 rounded-xl bg-gradient-to-r from-[var(--neon-pink)] to-[var(--neon-cyan)] text-white font-bold text-sm border-none cursor-pointer transition-all hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
        >
          <span>Open Profile</span>
          <span className="text-lg">👁️</span>
        </button>
      </div>
    </div>
  )
}
