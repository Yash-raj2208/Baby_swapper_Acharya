'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import Image from 'next/image'
import { BABY_PROFILES, BABY_GIFS, CRYING_AUDIO_URL, type Baby } from '@/lib/baby-data'
import { Optimizer } from '@/components/optimizer'
import { BabyCard } from '@/components/baby-card'
import { BabyModal } from '@/components/baby-modal'
import { 
  Sparkles, 
  Zap, 
  Trophy, 
  Clock, 
  MousePointer, 
  AlertCircle,
  Volume2,
  Heart,
  Star,
  Coffee,
  Flame,
  Skull,
  PartyPopper,
  Baby,
  Music,
  Headphones
} from 'lucide-react'

export default function Home() {
  const [selectedBaby, setSelectedBaby] = useState<Baby | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [clickCount, setClickCount] = useState(0)
  const [showUselessMessage, setShowUselessMessage] = useState(false)
  const [cursorMessage, setCursorMessage] = useState('')
  
  // Crying volume simulator states
  const [cryingVolume, setCryingVolume] = useState(30)
  const [isPlaying, setIsPlaying] = useState(false)
  const [heartCount, setHeartCount] = useState(0)
  const [coffeeCount, setCoffeeCount] = useState(0)
  const [sanityLevel, setSanityLevel] = useState(100)
  const [bassIntensity, setBassIntensity] = useState(0)
  const [showVolumeWarning, setShowVolumeWarning] = useState('')
  const [earsExploded, setEarsExploded] = useState(0)
  const [danceMode, setDanceMode] = useState(false)
  
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const animationRef = useRef<number | null>(null)

  // Funny cursor messages
  const CURSOR_MESSAGES = [
    "Why are you clicking here?",
    "That button does nothing.",
    "Still clicking? Impressive.",
    "You've been here for a while...",
    "Our AI is judging your clicks.",
    "Click harder. Just kidding.",
    "You've unlocked nothing!",
    "Achievement: Time Waster",
    "Your boss would not approve.",
    "Productivity: -1000%",
  ]

  const VOLUME_WARNINGS = [
    { min: 0, max: 20, msg: "Whisper mode... but can you even hear it?", icon: "🤫" },
    { min: 21, max: 40, msg: "Acceptable. For now.", icon: "😐" },
    { min: 41, max: 60, msg: "Getting spicy! The neighbors are concerned.", icon: "🌶️" },
    { min: 61, max: 80, msg: "WARNING: Ears at risk. No refunds.", icon: "⚠️" },
    { min: 81, max: 90, msg: "MAXIMUM CHAOS MODE ENGAGED!", icon: "🔥" },
    { min: 91, max: 100, msg: "☠️ RIP YOUR EARS ☠️ PHONK OVERLOAD!", icon: "💀" },
  ]

  useEffect(() => {
    if (clickCount > 0 && clickCount % 5 === 0) {
      const msg = CURSOR_MESSAGES[Math.floor(Math.random() * CURSOR_MESSAGES.length)]
      setCursorMessage(msg)
      setTimeout(() => setCursorMessage(''), 2500)
    }
  }, [clickCount])

  // Update volume warning based on current level
  useEffect(() => {
    const warning = VOLUME_WARNINGS.find(w => cryingVolume >= w.min && cryingVolume <= w.max)
    if (warning) {
      setShowVolumeWarning(`${warning.icon} ${warning.msg}`)
    }
  }, [cryingVolume])

  // Sanity decreases over time while playing
  useEffect(() => {
    if (isPlaying && sanityLevel > 0) {
      const interval = setInterval(() => {
        setSanityLevel(prev => Math.max(0, prev - (cryingVolume / 50)))
      }, 1000)
      return () => clearInterval(interval)
    }
  }, [isPlaying, cryingVolume, sanityLevel])

  // Bass visualization
  useEffect(() => {
    if (isPlaying) {
      const animate = () => {
        setBassIntensity(Math.random() * 30 + (cryingVolume / 2))
        animationRef.current = requestAnimationFrame(animate)
      }
      animate()
    } else {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      setBassIntensity(0)
    }
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isPlaying, cryingVolume])

  const openProfile = (id: number) => {
    setSelectedBaby(BABY_PROFILES.find((b) => b.id === id) || null)
    setIsModalOpen(true)
  }

  const handleUselessButton = () => {
    setClickCount(prev => prev + 1)
    setShowUselessMessage(true)
    setTimeout(() => setShowUselessMessage(false), 1500)
  }

  // Audio controls
  const startAudio = useCallback(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio(CRYING_AUDIO_URL)
      audioRef.current.loop = true
    }
    audioRef.current.volume = Math.max(0.01, cryingVolume / 100)
    audioRef.current.play()
    setIsPlaying(true)
  }, [cryingVolume])

  const updateVolume = useCallback((newVolume: number) => {
    // Minimum volume is 1%, cannot mute
    const clampedVolume = Math.max(1, Math.min(100, newVolume))
    setCryingVolume(clampedVolume)
    if (audioRef.current) {
      audioRef.current.volume = clampedVolume / 100
    }
    
    // Easter eggs at certain volumes
    if (clampedVolume >= 95 && !earsExploded) {
      setEarsExploded(prev => prev + 1)
    }
  }, [earsExploded])

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [])

  const toggleDanceMode = () => {
    setDanceMode(!danceMode)
  }

  return (
    <main className={`min-h-screen relative animated-gradient-bg ${danceMode ? 'scanline' : ''}`}>
      {/* Animated orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-20 left-20 w-96 h-96 rounded-full bg-[var(--neon-pink)]/20 blur-3xl animate-orb-1" />
        <div className="absolute bottom-20 right-20 w-80 h-80 rounded-full bg-[var(--neon-cyan)]/20 blur-3xl animate-orb-2" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-[var(--neon-purple)]/20 blur-3xl animate-orb-3" />
        {isPlaying && (
          <div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--neon-pink)]/30 blur-3xl transition-all duration-100"
            style={{ 
              width: `${200 + bassIntensity * 4}px`, 
              height: `${200 + bassIntensity * 4}px`,
              opacity: bassIntensity / 100
            }}
          />
        )}
      </div>

      {/* Useless Message Toast */}
      {showUselessMessage && (
        <div className="fixed top-20 right-6 z-50 px-5 py-3 rounded-2xl bg-[var(--card)] border-2 border-[var(--neon-pink)] text-[var(--neon-pink)] text-sm font-bold shadow-xl animate-float neon-glow">
          <AlertCircle className="inline mr-2" size={16} />
          Time wasted: +{clickCount}s
        </div>
      )}
      
      {/* Cursor Message */}
      {cursorMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-[var(--neon-yellow)] text-[var(--dark)] text-sm font-black shadow-lg animate-float">
          <MousePointer className="inline mr-2" size={14} />
          {cursorMessage}
        </div>
      )}

      {/* Disclaimer Banner */}
      <div className="bg-gradient-to-r from-[var(--neon-pink)]/20 via-[var(--neon-purple)]/20 to-[var(--neon-cyan)]/20 border-b border-white/10 py-2 px-4 text-center text-xs text-[var(--muted)] relative z-10">
        <AlertCircle className="inline mr-2" size={14} />
        This is a fictional and completely useless simulator. No babies were harmed, swapped, or optimized. Probably.
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-40 backdrop-blur-xl bg-[var(--dark)]/80 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="font-serif text-2xl font-bold gradient-text-fast cursor-default glitch">
            BabySwap 2.0
          </h1>
          <div className="flex items-center gap-4">
            <a href="#crying" className="text-sm text-[var(--muted)] hover:text-[var(--neon-pink)] transition-colors flex items-center gap-2 hover-pop">
              <Music size={16} />
              PHONK
            </a>
            <a href="#optimizer" className="text-sm text-[var(--muted)] hover:text-[var(--neon-cyan)] transition-colors flex items-center gap-2 hover-pop">
              <Zap size={16} />
              Optimizer
            </a>
            <a href="#profiles" className="text-sm text-[var(--muted)] hover:text-[var(--neon-green)] transition-colors flex items-center gap-2 hover-pop">
              <Star size={16} />
              Profiles
            </a>
            <button 
              onClick={handleUselessButton}
              className="text-sm text-[var(--muted)] hover:text-[var(--neon-yellow)] transition-colors flex items-center gap-2 crazy-shake cursor-pointer"
            >
              <Clock size={16} />
              Waste Time ({clickCount})
            </button>
            <button
              onClick={toggleDanceMode}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                danceMode 
                  ? 'bg-[var(--neon-pink)] text-white neon-glow' 
                  : 'bg-[var(--card)] text-[var(--muted)] border border-white/10 hover:border-[var(--neon-pink)]'
              }`}
            >
              {danceMode ? 'PARTY MODE ON' : 'Party Mode'}
            </button>
          </div>
        </div>
      </nav>

      {/* Ticker */}
      <div className="bg-[var(--card)]/50 border-b border-white/5 py-2 overflow-hidden relative z-10">
        <div className="flex animate-ticker">
          {[
            { icon: '🔥', text: '10,482 babies optimized today' },
            { icon: '💀', text: '0% success rate' },
            { icon: '🧠', text: 'AI disappointment engine running' },
            { icon: '👶', text: 'All babies still crying' },
            { icon: '⭐', text: '4.2/5 stars — "completely pointless, loved it"' },
            { icon: '🎵', text: 'PHONK MODE ACTIVATED' },
            { icon: '🔥', text: '10,482 babies optimized today' },
            { icon: '💀', text: '0% success rate' },
            { icon: '🧠', text: 'AI disappointment engine running' },
            { icon: '👶', text: 'All babies still crying' },
            { icon: '⭐', text: '4.2/5 stars — "completely pointless, loved it"' },
            { icon: '🎵', text: 'PHONK MODE ACTIVATED' },
          ].map((item, i) => (
            <span key={i} className="flex-shrink-0 px-8 text-sm text-[var(--muted)]">
              {item.icon} {item.text} <span className="text-white/20 mx-4">|</span>
            </span>
          ))}
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative py-20 px-6 overflow-hidden z-10">
        <div className="max-w-5xl mx-auto text-center relative">
          {/* Featured Baby GIFs */}
          <div className="flex items-center justify-center gap-8 mb-10">
            <div className="relative hover-jello cursor-pointer">
              <div className="w-28 h-28 rounded-full overflow-hidden gif-frame">
                <Image 
                  src={BABY_GIFS.crying} 
                  alt="Crying baby" 
                  width={112} 
                  height={112}
                  className="w-full h-full object-cover"
                  unoptimized
                />
              </div>
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[var(--neon-pink)] text-white">
                CRIER
              </span>
            </div>
            <div className="relative hover-jello cursor-pointer">
              <div className="w-36 h-36 rounded-full overflow-hidden gif-frame neon-glow">
                <Image 
                  src={BABY_GIFS.happy} 
                  alt="Happy baby" 
                  width={144} 
                  height={144}
                  className="w-full h-full object-cover"
                  unoptimized
                />
              </div>
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-bold bg-[var(--neon-green)] text-[var(--dark)]">
                FEATURED
              </span>
            </div>
            <div className="relative hover-jello cursor-pointer">
              <div className="w-28 h-28 rounded-full overflow-hidden gif-frame">
                <Image 
                  src={BABY_GIFS.sleepy} 
                  alt="Sleepy baby" 
                  width={112} 
                  height={112}
                  className="w-full h-full object-cover"
                  unoptimized
                />
              </div>
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[var(--neon-cyan)] text-[var(--dark)]">
                SLEEPER
              </span>
            </div>
          </div>

          {/* Badges */}
          <div className="flex items-center justify-center gap-3 mb-8 flex-wrap">
            <span className="px-4 py-2 rounded-full text-xs font-bold bg-[var(--neon-pink)]/20 text-[var(--neon-pink)] border border-[var(--neon-pink)]/50 flex items-center gap-2 hover-bounce cursor-default">
              <Sparkles size={14} />
              AI-Powered
            </span>
            <span className="px-4 py-2 rounded-full text-xs font-bold bg-[var(--neon-cyan)]/20 text-[var(--neon-cyan)] border border-[var(--neon-cyan)]/50 flex items-center gap-2 hover-bounce cursor-default">
              <Headphones size={14} />
              PHONK Enhanced
            </span>
            <span className="px-4 py-2 rounded-full text-xs font-bold bg-[var(--neon-yellow)]/20 text-[var(--neon-yellow)] border border-[var(--neon-yellow)]/50 flex items-center gap-2 hover-bounce cursor-default">
              <Trophy size={14} />
              99.9% Useless
            </span>
          </div>

          {/* Hero Text */}
          <h2 className={`font-serif text-5xl md:text-7xl font-bold text-white mb-6 leading-tight text-balance ${danceMode ? 'neon-text' : ''}`}>
            The World's First
            <br />
            <span className="gradient-text">Baby Expectation</span>{' '}
            <span className="relative inline-block hover-wiggle">
              Optimizer
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 8" fill="none">
                <path d="M0 4C50 0 150 8 200 4" stroke="url(#underline-neon)" strokeWidth="4" strokeLinecap="round"/>
                <defs>
                  <linearGradient id="underline-neon" x1="0" y1="0" x2="200" y2="0">
                    <stop stopColor="var(--neon-pink)"/>
                    <stop offset="0.5" stopColor="var(--neon-cyan)"/>
                    <stop offset="1" stopColor="var(--neon-green)"/>
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </h2>

          <p className="text-lg text-[var(--muted)] mb-10 max-w-2xl mx-auto leading-relaxed text-pretty">
            Finally — a startup solution to the age-old problem of your baby not being what you expected. 
            Now with <span className="text-[var(--neon-pink)] font-bold">PHONK</span> crying simulator and 
            <span className="text-[var(--neon-cyan)] font-bold"> real baby GIFs</span>.
          </p>

          {/* CTAs */}
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <a 
              href="#crying"
              className="btn-shine hover-pop px-8 py-4 rounded-full bg-gradient-to-r from-[var(--neon-pink)] to-[var(--neon-purple)] text-white font-bold text-lg transition-all flex items-center gap-2"
            >
              <Music size={20} />
              Start PHONK
            </a>
            <a 
              href="#optimizer"
              className="btn-shine hover-pop px-8 py-4 rounded-full bg-gradient-to-r from-[var(--neon-cyan)] to-[var(--neon-green)] text-[var(--dark)] font-bold text-lg transition-all flex items-center gap-2"
            >
              <Zap size={20} />
              Optimize Baby
            </a>
          </div>

          {/* Floating Stats */}
          <div className="flex items-center justify-center gap-8 mt-16 flex-wrap">
            {[
              { icon: <Flame size={20} />, num: '∞', label: 'Tears Analyzed', color: 'var(--neon-orange)' },
              { icon: <Skull size={20} />, num: '0%', label: 'Success Rate', color: 'var(--neon-red)' },
              { icon: <Clock size={20} />, num: '4am', label: 'Avg Wake Time', color: 'var(--neon-cyan)' },
              { icon: <PartyPopper size={20} />, num: '100x', label: 'Expectations Crushed', color: 'var(--neon-yellow)' },
            ].map((stat, i) => (
              <div key={i} className="text-center hover-float cursor-default group">
                <div className="flex items-center justify-center gap-2 transition-colors" style={{ color: stat.color }}>
                  {stat.icon}
                  <span className="text-2xl font-black">{stat.num}</span>
                </div>
                <span className="text-xs text-[var(--muted)] group-hover:text-white transition-colors">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="h-1 bg-gradient-to-r from-transparent via-[var(--neon-pink)] to-transparent relative z-10" />

      {/* BABY CRYING PHONK SIMULATOR */}
      <section id="crying" className="py-20 px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="px-4 py-2 rounded-full text-xs font-bold bg-[var(--neon-pink)]/20 text-[var(--neon-pink)] border border-[var(--neon-pink)]/50 inline-flex items-center gap-2">
              <Music size={14} />
              PHONK MODE
            </span>
            <h3 className="font-serif text-3xl md:text-5xl font-bold text-white mt-4 mb-3 gradient-text">
              Baby Crying PHONK Simulator
            </h3>
            <p className="text-[var(--muted)] max-w-xl mx-auto">
              Experience the authentic sound of parenting... with a <span className="text-[var(--neon-pink)] font-bold">PHONK</span> twist. 
              <span className="text-[var(--neon-yellow)]"> WARNING: MUTE IS NOT AN OPTION.</span>
            </p>
          </div>

          <div 
            className="relative p-8 rounded-3xl bg-[var(--card)] border-2 overflow-hidden rainbow-border"
            style={{
              transform: isPlaying ? `scale(${1 + bassIntensity / 500})` : 'scale(1)',
              transition: 'transform 0.1s ease'
            }}
          >
            {/* Animated background when playing */}
            {isPlaying && (
              <div className="absolute inset-0 opacity-30">
                <div 
                  className="absolute inset-0 bg-gradient-to-br from-[var(--neon-pink)]/40 via-transparent to-[var(--neon-cyan)]/40"
                  style={{ opacity: bassIntensity / 100 }}
                />
              </div>
            )}
            
            <div className="relative">
              {/* Header */}
              <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
                <h4 className="font-serif text-2xl font-bold text-white flex items-center gap-3">
                  <span className={`text-4xl ${isPlaying ? 'animate-float' : ''}`}>
                    {isPlaying ? '🔊' : '🎵'}
                  </span>
                  PHONK Control Panel
                </h4>
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1.5 rounded-full text-xs bg-[var(--neon-red)]/20 text-[var(--neon-red)] font-bold border border-[var(--neon-red)]/50 flex items-center gap-2">
                    <Skull size={14} />
                    MUTE IMPOSSIBLE
                  </span>
                  {sanityLevel < 50 && (
                    <span className="px-3 py-1.5 rounded-full text-xs bg-[var(--neon-yellow)]/20 text-[var(--neon-yellow)] font-bold animate-pulse">
                      SANITY CRITICAL
                    </span>
                  )}
                </div>
              </div>

              {/* GIF Display */}
              <div className="flex justify-center mb-8">
                <div 
                  className={`relative w-48 h-48 rounded-2xl overflow-hidden gif-frame ${isPlaying ? 'bass-pulse' : ''}`}
                  style={{
                    boxShadow: isPlaying 
                      ? `0 0 ${20 + bassIntensity}px rgba(255, 46, 151, ${bassIntensity / 100}),
                         0 0 ${40 + bassIntensity}px rgba(0, 240, 255, ${bassIntensity / 150})`
                      : 'none'
                  }}
                >
                  <Image 
                    src={cryingVolume > 70 ? BABY_GIFS.crying : cryingVolume > 40 ? BABY_GIFS.happy : BABY_GIFS.sleepy}
                    alt="Baby reaction"
                    width={192}
                    height={192}
                    className="w-full h-full object-cover"
                    unoptimized
                  />
                  {isPlaying && (
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--neon-pink)]/30 to-transparent" />
                  )}
                </div>
              </div>

              {/* Volume Slider */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm text-[var(--muted)] flex items-center gap-2">
                    <Volume2 size={16} className="text-[var(--neon-cyan)]" />
                    Crying Volume
                  </span>
                  <span className={`text-2xl font-black ${
                    cryingVolume > 80 ? 'text-[var(--neon-red)] neon-text' : 
                    cryingVolume > 50 ? 'text-[var(--neon-orange)]' : 
                    'text-[var(--neon-green)]'
                  }`}>
                    {cryingVolume}%
                  </span>
                </div>
                
                <input
                  type="range"
                  min="1"
                  max="100"
                  value={cryingVolume}
                  onChange={(e) => updateVolume(parseInt(e.target.value))}
                  className="w-full h-4 rounded-full appearance-none cursor-pointer"
                />
                
                <div className="flex justify-between text-xs mt-3">
                  <span className="text-[var(--neon-green)]">Min (1%)</span>
                  <span className="text-[var(--muted)] font-bold px-3 py-1 rounded-full bg-white/5">
                    {showVolumeWarning}
                  </span>
                  <span className="text-[var(--neon-red)]">MAX (100%)</span>
                </div>
              </div>

              {/* Play Button */}
              <div className="flex justify-center mb-8">
                <button
                  onClick={isPlaying ? () => {
                    if (audioRef.current) {
                      audioRef.current.pause()
                    }
                    setIsPlaying(false)
                  } : startAudio}
                  className={`btn-shine hover-pop px-10 py-4 rounded-full font-black text-lg flex items-center gap-3 transition-all cursor-pointer ${
                    isPlaying 
                      ? 'bg-[var(--neon-red)] text-white neon-glow' 
                      : 'bg-gradient-to-r from-[var(--neon-pink)] to-[var(--neon-cyan)] text-white'
                  }`}
                >
                  {isPlaying ? (
                    <>
                      <span className="animate-pulse">■</span>
                      STOP THE MADNESS
                    </>
                  ) : (
                    <>
                      <Music size={24} />
                      PLAY PHONK CRYING
                    </>
                  )}
                </button>
              </div>

              {/* Fun Stats Row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <button 
                  onClick={() => setHeartCount(prev => prev + 1)}
                  className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-[var(--dark-2)] border border-[var(--neon-pink)]/30 text-[var(--neon-pink)] hover:bg-[var(--neon-pink)]/10 transition-all hover:scale-105 cursor-pointer group"
                >
                  <Heart size={28} fill={heartCount > 0 ? 'currentColor' : 'none'} className="group-hover:animate-pulse" />
                  <span className="text-xl font-black">{heartCount}</span>
                  <span className="text-[10px] text-[var(--muted)]">Hearts Given</span>
                </button>
                
                <button 
                  onClick={() => setCoffeeCount(prev => prev + 1)}
                  className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-[var(--dark-2)] border border-[var(--neon-orange)]/30 text-[var(--neon-orange)] hover:bg-[var(--neon-orange)]/10 transition-all hover:scale-105 cursor-pointer group"
                >
                  <Coffee size={28} className="group-hover:animate-bounce" />
                  <span className="text-xl font-black">{coffeeCount}</span>
                  <span className="text-[10px] text-[var(--muted)]">Coffees Needed</span>
                </button>
                
                <div className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-[var(--dark-2)] border border-[var(--neon-cyan)]/30">
                  <Baby size={28} className={`text-[var(--neon-cyan)] ${sanityLevel < 30 ? 'animate-pulse' : ''}`} />
                  <span className={`text-xl font-black ${
                    sanityLevel > 50 ? 'text-[var(--neon-green)]' : 
                    sanityLevel > 20 ? 'text-[var(--neon-yellow)]' : 
                    'text-[var(--neon-red)]'
                  }`}>
                    {Math.round(sanityLevel)}%
                  </span>
                  <span className="text-[10px] text-[var(--muted)]">Sanity Left</span>
                </div>
                
                <div className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-[var(--dark-2)] border border-[var(--neon-purple)]/30">
                  <Skull size={28} className={`text-[var(--neon-purple)] ${earsExploded > 0 ? 'text-[var(--neon-red)]' : ''}`} />
                  <span className="text-xl font-black text-[var(--neon-purple)]">{earsExploded}</span>
                  <span className="text-[10px] text-[var(--muted)]">Ears Exploded</span>
                </div>
              </div>

              {/* Achievement Unlocked */}
              {earsExploded > 0 && (
                <div className="mt-6 p-4 rounded-2xl bg-gradient-to-r from-[var(--neon-pink)]/20 to-[var(--neon-cyan)]/20 border border-white/10 text-center animate-float">
                  <span className="text-2xl">🏆</span>
                  <p className="text-sm font-bold text-white mt-2">Achievement Unlocked: EARBLEED SURVIVOR</p>
                  <p className="text-xs text-[var(--muted)]">You turned it up to 95%+. You absolute madlad.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="h-1 bg-gradient-to-r from-transparent via-[var(--neon-cyan)] to-transparent relative z-10" />

      {/* Optimizer Section */}
      <section id="optimizer" className="py-20 px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <span className="px-4 py-2 rounded-full text-xs font-bold bg-[var(--neon-purple)]/20 text-[var(--neon-purple)] border border-[var(--neon-purple)]/50 inline-flex items-center gap-2">
              <Zap size={14} />
              Core Feature
            </span>
            <h3 className="font-serif text-3xl md:text-5xl font-bold text-white mt-4 mb-3 gradient-text">
              The Optimizer
            </h3>
            <p className="text-[var(--muted)] max-w-xl mx-auto">
              Enter your baby's current state, your wildly unrealistic expectations, and{' '}
              <span className="text-[var(--neon-yellow)]">customize your own keywords</span>. Our AI will match you with the perfect baby. (It won't.)
            </p>
          </div>

          <Optimizer />
        </div>
      </section>

      {/* Divider */}
      <div className="h-1 bg-gradient-to-r from-transparent via-[var(--neon-green)] to-transparent relative z-10" />

      {/* All Profiles Section */}
      <section id="profiles" className="py-20 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <span className="px-4 py-2 rounded-full text-xs font-bold bg-[var(--neon-green)]/20 text-[var(--neon-green)] border border-[var(--neon-green)]/50 inline-flex items-center gap-2">
              <Star size={14} />
              Full Inventory
            </span>
            <h3 className="font-serif text-3xl md:text-5xl font-bold text-white mt-4 mb-3 gradient-text">
              All Baby Profiles
            </h3>
            <p className="text-[var(--muted)] max-w-xl mx-auto">
              Browse our curated selection of completely fictional babies. Click "Open Profile" for the full dossier — bio data, stats, funny moments, and more.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BABY_PROFILES.map((baby) => (
              <BabyCard key={baby.id} baby={baby} onOpenProfile={openProfile} />
            ))}
          </div>
        </div>
      </section>

      {/* Premium Section */}
      <section className="py-20 px-6 relative overflow-hidden z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--neon-purple)]/10 to-transparent" />
        
        <div className="max-w-3xl mx-auto relative">
          <div className="p-8 rounded-3xl bg-[var(--card)] border-2 border-[var(--neon-purple)] text-center card-hover">
            <span className="px-4 py-1.5 rounded-full text-xs bg-[var(--neon-purple)] text-white font-black">
              NEW PLAN
            </span>
            <h3 className="font-serif text-3xl font-bold gradient-text mt-4 mb-2">
              BabySwap Pro Max Ultra++
            </h3>
            <p className="text-[var(--muted)] mb-4">
              For parents who want to optimize their disappointment at enterprise scale.
            </p>
            <p className="text-3xl font-black text-white mb-6">
              $9,999 <span className="text-sm text-[var(--muted)] font-normal">/month (first charge immediate)</span>
            </p>

            <div className="grid grid-cols-2 gap-3 mb-8">
              {[
                'Ad-free crying',
                '2x faster tantrums',
                'AI disappointment prediction',
                'PHONK crying premium',
                '24/7 grandma hotline',
                'Unlimited baby swaps',
                'Neon-tier expectations',
                'Weekly crying reports',
                'Silence (not included)',
                'IIT probability meter',
              ].map((feature, i) => (
                <div key={i} className="text-sm text-[var(--muted)] flex items-center gap-2">
                  <span className="text-[var(--neon-green)]">✓</span> {feature}
                </div>
              ))}
            </div>

            <button 
              onClick={() => {
                setClickCount(prev => prev + 100)
                alert("Thank you for your interest! Unfortunately, our payment system is powered by the same AI as this app. It doesn't work either.")
              }}
              className="btn-shine hover-pop px-8 py-4 rounded-full bg-gradient-to-r from-[var(--neon-purple)] to-[var(--neon-pink)] text-white font-bold cursor-pointer transition-all hover:shadow-lg hover:shadow-[var(--neon-purple)]/30"
            >
              Upgrade Now
            </button>
            <p className="text-xs text-[var(--muted)] mt-4">
              By clicking, you agree to nothing. We don't have a legal team.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10 bg-[var(--dark)]/80 relative z-10">
        <div className="max-w-7xl mx-auto text-center">
          <h4 className="font-serif text-2xl font-bold gradient-text mb-4">BabySwap 2.0</h4>
          <p className="text-sm text-[var(--muted)] mb-6 max-w-xl mx-auto">
            The world's first AI-powered baby expectation optimizer with PHONK crying simulator. 
            Completely useless, but very entertaining.
          </p>
          <div className="flex items-center justify-center gap-6 text-xs text-[var(--muted)]">
            <span className="hover:text-[var(--neon-pink)] transition-colors cursor-pointer hover-pop">Privacy Policy (LOL)</span>
            <span>•</span>
            <span className="hover:text-[var(--neon-cyan)] transition-colors cursor-pointer hover-pop">Terms of Service (None)</span>
            <span>•</span>
            <span className="hover:text-[var(--neon-green)] transition-colors cursor-pointer hover-pop">Contact (We won't respond)</span>
          </div>
          <p className="text-xs text-[var(--muted)]/50 mt-8">
            © 2026 BabySwap Inc. All rights reserved. Just kidding, steal whatever you want.
          </p>
        </div>
      </footer>

      {/* Profile Modal */}
      <BabyModal baby={selectedBaby} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main>
  )
}
