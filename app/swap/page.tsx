'use client'

import { useState, useEffect, useRef, useCallback, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import { BABY_PROFILES, BABY_GIFS, CRYING_AUDIO_URL, INTEREST_OPTIONS } from '@/lib/baby-data'
import { 
  ArrowLeftRight, 
  Volume2, 
  Sparkles, 
  ArrowLeft,
  Zap,
  Heart,
  ThumbsUp,
  ThumbsDown,
  PartyPopper,
  AlertTriangle,
  RotateCcw,
  Trophy,
  Frown,
  Smile,
  Meh,
  Coffee,
  Bug,
  Home,
  Music,
  Star,
  Skull
} from 'lucide-react'

// Your baby data input
interface YourBaby {
  name: string
  age: string
  interests: string[]
  cryingLevel: number
  sleepHours: number
  cuteness: number
  chaosLevel: number
}

// Funny reactions for various interactions
const SWAP_REACTIONS = [
  "The universe trembles at your decision...",
  "Are you absolutely sure? Our lawyers aren't ready for this.",
  "Processing... just kidding, we don't do anything.",
  "The stars have aligned. Or not. We can't tell.",
  "Initiating interdimensional baby transfer...",
  "Warning: This may cause existential dread.",
]

function SwapPageContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const selectedBabyId = parseInt(searchParams.get('babyId') || '0')
  const selectedBaby = BABY_PROFILES.find(b => b.id === selectedBabyId) || BABY_PROFILES[0]
  
  const [yourBaby, setYourBaby] = useState<YourBaby>({
    name: '',
    age: '',
    interests: [],
    cryingLevel: 75,
    sleepHours: 3,
    cuteness: 85,
    chaosLevel: 90,
  })
  
  const [swapInitiated, setSwapInitiated] = useState(false)
  const [swapComplete, setSwapComplete] = useState(false)
  const [currentReaction, setCurrentReaction] = useState('')
  const [cryingVolume, setCryingVolume] = useState(30)
  const [isPlaying, setIsPlaying] = useState(false)
  const [likeCount, setLikeCount] = useState(0)
  const [dislikeCount, setDislikeCount] = useState(0)
  
  // Initialize random counts on client-side only to avoid hydration mismatch
  useEffect(() => {
    setLikeCount(Math.floor(Math.random() * 1000))
    setDislikeCount(Math.floor(Math.random() * 100))
  }, [])
  const [confettiActive, setConfettiActive] = useState(false)
  const [babyMood, setBabyMood] = useState<'happy' | 'neutral' | 'angry'>('neutral')
  const [coffeeCount, setCoffeeCount] = useState(0)
  const [bugReports, setBugReports] = useState(0)
  const [showUselessAlert, setShowUselessAlert] = useState(false)
  const [bassIntensity, setBassIntensity] = useState(0)
  const [heartCount, setHeartCount] = useState(0)
  
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const animationRef = useRef<number | null>(null)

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

  // Audio controls using the phonk MP3
  const startAudio = useCallback(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio(CRYING_AUDIO_URL)
      audioRef.current.loop = true
    }
    audioRef.current.volume = Math.max(0.01, cryingVolume / 100)
    audioRef.current.play()
    setIsPlaying(true)
  }, [cryingVolume])

  const stopAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
    }
    setIsPlaying(false)
  }, [])

  useEffect(() => {
    if (audioRef.current && isPlaying) {
      audioRef.current.volume = Math.max(0.01, cryingVolume / 100)
    }
  }, [cryingVolume, isPlaying])

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [])

  const toggleInterest = (interest: string) => {
    setYourBaby(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }))
  }

  const initiateSwap = () => {
    if (!yourBaby.name || !yourBaby.age) return
    
    setSwapInitiated(true)
    setCurrentReaction(SWAP_REACTIONS[Math.floor(Math.random() * SWAP_REACTIONS.length)])
    
    setTimeout(() => {
      setCurrentReaction("Running 10,000 baby simulations...")
    }, 1500)
    
    setTimeout(() => {
      setCurrentReaction("Consulting the baby oracle...")
    }, 3000)
    
    setTimeout(() => {
      setCurrentReaction("PHONK intensifies...")
    }, 4500)
    
    setTimeout(() => {
      setSwapComplete(true)
      setConfettiActive(true)
      if (audioRef.current && isPlaying) {
        audioRef.current.pause()
        setIsPlaying(false)
      }
      setTimeout(() => setConfettiActive(false), 5000)
    }, 6000)
  }

  const triggerConfetti = () => {
    setConfettiActive(true)
    setTimeout(() => setConfettiActive(false), 3000)
  }

  const reportBug = () => {
    setBugReports(prev => prev + 1)
    setShowUselessAlert(true)
    setTimeout(() => setShowUselessAlert(false), 2000)
  }

  const stars = String.fromCodePoint(0x2B50).repeat(selectedBaby.stars) + String.fromCodePoint(0x2606).repeat(5 - selectedBaby.stars)

  return (
    <main className="min-h-screen relative animated-gradient-bg">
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

      {/* Confetti Effect */}
      {confettiActive && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {Array.from({ length: 80 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-3 h-3 animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                backgroundColor: ['var(--neon-pink)', 'var(--neon-cyan)', 'var(--neon-yellow)', 'var(--neon-green)', 'var(--neon-purple)'][Math.floor(Math.random() * 5)],
                animationDelay: `${Math.random() * 2}s`,
                borderRadius: Math.random() > 0.5 ? '50%' : '0',
              }}
            />
          ))}
        </div>
      )}

      {/* Useless Alert */}
      {showUselessAlert && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-2xl bg-[var(--card)] border-2 border-[var(--neon-pink)] text-[var(--neon-pink)] text-sm font-bold shadow-xl animate-float neon-glow">
          Bug #{bugReports} reported. We will ignore it shortly.
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[var(--dark)]/80 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button 
            onClick={() => router.push('/')}
            className="flex items-center gap-2 text-[var(--muted)] hover:text-[var(--neon-cyan)] transition-colors hover-pop cursor-pointer"
          >
            <ArrowLeft size={20} />
            <span className="font-bold">Back to Optimizer</span>
          </button>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setCoffeeCount(prev => prev + 1)}
              className="flex items-center gap-2 px-3 py-2 rounded-full bg-[var(--card)] border border-[var(--neon-orange)]/30 hover:border-[var(--neon-orange)] transition-all text-sm hover-bounce cursor-pointer"
            >
              <Coffee size={16} className="text-[var(--neon-orange)]" />
              <span className="text-[var(--muted)]">{coffeeCount}</span>
            </button>
            
            <button 
              onClick={reportBug}
              className="flex items-center gap-2 px-3 py-2 rounded-full bg-[var(--card)] border border-[var(--neon-red)]/30 hover:border-[var(--neon-red)] transition-all text-sm hover-bounce cursor-pointer"
            >
              <Bug size={16} className="text-[var(--neon-red)]" />
              <span className="text-[var(--muted)]">{bugReports}</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-12 relative z-10">
        {/* Page Title */}
        <div className="text-center mb-12">
          <span className="px-4 py-2 rounded-full text-xs font-bold bg-[var(--neon-pink)]/20 text-[var(--neon-pink)] border border-[var(--neon-pink)]/50 inline-flex items-center gap-2">
            <Zap size={14} />
            SWAP INTERFACE v2.0
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-white mt-4 mb-3 gradient-text">
            Baby Swap Chamber
          </h1>
          <p className="text-[var(--muted)] max-w-xl mx-auto">
            Enter your baby's details below. Review both profiles side-by-side. Make the swap. Regret nothing. (Or everything.)
          </p>
        </div>

        {!swapComplete ? (
          <>
            {/* Side by Side Comparison */}
            <div className="grid lg:grid-cols-2 gap-8 mb-12">
              {/* YOUR BABY - Input Form */}
              <div className="p-6 rounded-3xl bg-[var(--card)] border-2 border-white/10 hover:border-[var(--neon-cyan)]/50 transition-all">
                <div className="mb-6">
                  <h2 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                    <span className="text-2xl">👶</span>
                    Your Current Baby
                  </h2>
                  <p className="text-sm text-[var(--muted)]">The one you're "trading"</p>
                </div>

                <div className="space-y-6">
                  {/* Baby Display */}
                  <div className="flex flex-col items-center p-6 rounded-2xl bg-[var(--dark-2)] border border-white/5">
                    <div className="w-28 h-28 rounded-full overflow-hidden gif-frame mb-4">
                      <Image 
                        src={babyMood === 'angry' ? BABY_GIFS.crying : babyMood === 'happy' ? BABY_GIFS.happy : BABY_GIFS.sleepy}
                        alt="Your baby"
                        width={112}
                        height={112}
                        className="w-full h-full object-cover"
                        unoptimized
                      />
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => setBabyMood('happy')} className={`p-2 rounded-full transition-all hover:scale-110 cursor-pointer ${babyMood === 'happy' ? 'bg-[var(--neon-green)]/20 ring-2 ring-[var(--neon-green)]' : 'bg-[var(--card)]'}`}>
                        <Smile size={20} className="text-[var(--neon-green)]" />
                      </button>
                      <button onClick={() => setBabyMood('neutral')} className={`p-2 rounded-full transition-all hover:scale-110 cursor-pointer ${babyMood === 'neutral' ? 'bg-[var(--neon-cyan)]/20 ring-2 ring-[var(--neon-cyan)]' : 'bg-[var(--card)]'}`}>
                        <Meh size={20} className="text-[var(--neon-cyan)]" />
                      </button>
                      <button onClick={() => setBabyMood('angry')} className={`p-2 rounded-full transition-all hover:scale-110 cursor-pointer ${babyMood === 'angry' ? 'bg-[var(--neon-pink)]/20 ring-2 ring-[var(--neon-pink)]' : 'bg-[var(--card)]'}`}>
                        <Frown size={20} className="text-[var(--neon-pink)]" />
                      </button>
                    </div>
                  </div>

                  {/* Name Input */}
                  <div>
                    <label className="block text-sm text-[var(--muted)] mb-2">Baby Name</label>
                    <input
                      type="text"
                      value={yourBaby.name}
                      onChange={(e) => setYourBaby(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g., Little Chaos Machine"
                      className="w-full bg-[var(--dark-2)] border-2 border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-[var(--neon-cyan)] transition-colors placeholder:text-[var(--muted)]/50"
                    />
                  </div>

                  {/* Age Input */}
                  <div>
                    <label className="block text-sm text-[var(--muted)] mb-2">Age</label>
                    <input
                      type="text"
                      value={yourBaby.age}
                      onChange={(e) => setYourBaby(prev => ({ ...prev, age: e.target.value }))}
                      placeholder="e.g., 8 months of chaos"
                      className="w-full bg-[var(--dark-2)] border-2 border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-[var(--neon-cyan)] transition-colors placeholder:text-[var(--muted)]/50"
                    />
                  </div>

                  {/* Interests Selection */}
                  <div>
                    <label className="block text-sm text-[var(--muted)] mb-2">Baby's Interests</label>
                    <div className="flex flex-wrap gap-2">
                      {INTEREST_OPTIONS.slice(0, 8).map((interest) => (
                        <button
                          key={interest}
                          onClick={() => toggleInterest(interest)}
                          className={`hover-bounce px-3 py-1.5 rounded-full text-xs border-2 transition-all cursor-pointer ${
                            yourBaby.interests.includes(interest)
                              ? 'bg-[var(--neon-cyan)] text-[var(--dark)] border-[var(--neon-cyan)] font-bold'
                              : 'bg-[var(--dark-2)] text-[var(--muted)] border-white/10 hover:border-[var(--neon-cyan)]'
                          }`}
                        >
                          {interest}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Stats Sliders */}
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-[var(--muted)]">Crying Level</span>
                        <span className="text-[var(--neon-pink)] font-bold">{yourBaby.cryingLevel}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={yourBaby.cryingLevel}
                        onChange={(e) => setYourBaby(prev => ({ ...prev, cryingLevel: parseInt(e.target.value) }))}
                        className="w-full"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-[var(--muted)]">Chaos Level</span>
                        <span className="text-[var(--neon-orange)] font-bold">{yourBaby.chaosLevel}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={yourBaby.chaosLevel}
                        onChange={(e) => setYourBaby(prev => ({ ...prev, chaosLevel: parseInt(e.target.value) }))}
                        className="w-full"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* SELECTED BABY - Display */}
              <div className="p-6 rounded-3xl bg-[var(--card)] border-2 border-white/10 hover:border-[var(--neon-pink)]/50 transition-all relative overflow-hidden">
                <div className="mb-6 flex justify-between items-start">
                  <div>
                    <h2 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                      <span className="text-2xl">{selectedBaby.emoji}</span>
                      Selected Baby
                    </h2>
                    <p className="text-sm text-[var(--muted)]">The one you want (supposedly)</p>
                  </div>
                  {selectedBaby.ribbon && (
                    <span 
                      className="px-3 py-1 rounded-full text-xs font-black text-white animate-pulse"
                      style={{ backgroundColor: selectedBaby.rc }}
                    >
                      {selectedBaby.ribbon}
                    </span>
                  )}
                </div>

                <div className="space-y-6">
                  {/* Baby Display */}
                  <div className="flex flex-col items-center p-6 rounded-2xl border border-white/5" style={{ background: selectedBaby.bg }}>
                    {selectedBaby.gifUrl ? (
                      <div className="w-28 h-28 rounded-full overflow-hidden gif-frame mb-3">
                        <Image 
                          src={selectedBaby.gifUrl}
                          alt={selectedBaby.name}
                          width={112}
                          height={112}
                          className="w-full h-full object-cover"
                          unoptimized
                        />
                      </div>
                    ) : (
                      <span className="text-6xl mb-3 animate-float">{selectedBaby.emoji}</span>
                    )}
                    <h3 className="font-serif text-xl font-bold text-white">{selectedBaby.name}</h3>
                    <p className="text-sm text-[var(--muted)]">{selectedBaby.handle} - {selectedBaby.age}</p>
                    <p className="text-sm mt-1">{stars}</p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {selectedBaby.tags.slice(0, 4).map((tag, i) => (
                      <span key={i} className="px-3 py-1 rounded-full text-xs bg-white/5 text-[var(--muted)] border border-white/10 hover:bg-[var(--neon-pink)]/10 hover:text-[var(--neon-pink)] hover:border-[var(--neon-pink)]/30 transition-all cursor-default">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="space-y-3">
                    {selectedBaby.stats.slice(0, 3).map((stat, i) => (
                      <div key={i}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-[var(--muted)]">{stat.l}</span>
                          <span className="font-bold" style={{ color: stat.c }}>{stat.v}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-[var(--dark-2)] overflow-hidden">
                          <div 
                            className="h-full rounded-full transition-all duration-500"
                            style={{ width: `${stat.v}%`, backgroundColor: stat.c }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Like/Dislike */}
                  <div className="flex gap-3">
                    <button 
                      onClick={() => { setLikeCount(prev => prev + 1); triggerConfetti() }}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-[var(--neon-green)]/10 border border-[var(--neon-green)]/30 text-[var(--neon-green)] hover:bg-[var(--neon-green)]/20 transition-all hover:scale-105 cursor-pointer"
                    >
                      <ThumbsUp size={16} />
                      <span className="font-bold">{likeCount}</span>
                    </button>
                    <button 
                      onClick={() => setDislikeCount(prev => prev + 1)}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-[var(--neon-red)]/10 border border-[var(--neon-red)]/30 text-[var(--neon-red)] hover:bg-[var(--neon-red)]/20 transition-all hover:scale-105 cursor-pointer"
                    >
                      <ThumbsDown size={16} />
                      <span className="font-bold">{dislikeCount}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* PHONK Crying Simulator */}
            <div className="p-6 rounded-3xl bg-[var(--card)] border-2 border-[var(--neon-pink)]/30 mb-12 rainbow-border">
              <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
                <h3 className="font-serif text-xl font-bold text-white flex items-center gap-3">
                  <Music size={24} className="text-[var(--neon-pink)]" />
                  PHONK Crying Simulator
                </h3>
                <span className="px-3 py-1.5 rounded-full text-xs bg-[var(--neon-red)]/20 text-[var(--neon-red)] font-bold border border-[var(--neon-red)]/50 flex items-center gap-2">
                  <Skull size={14} />
                  NO MUTE
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Volume Slider */}
                <div className="flex flex-col justify-center">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-sm text-[var(--muted)]">Volume (Min 1%)</span>
                    <span className={`text-xl font-black ${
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
                    onChange={(e) => setCryingVolume(Math.max(1, parseInt(e.target.value)))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-[var(--muted)] mt-2">
                    <span>Whisper (1%)</span>
                    <span>EARBLEED (100%)</span>
                  </div>
                </div>

                {/* Play/Stop Button */}
                <div className="flex flex-col items-center justify-center gap-4">
                  <button
                    onClick={isPlaying ? stopAudio : startAudio}
                    className={`btn-shine hover-pop px-8 py-4 rounded-full font-black text-lg flex items-center gap-3 transition-all cursor-pointer ${
                      isPlaying 
                        ? 'bg-[var(--neon-red)] text-white neon-glow' 
                        : 'bg-gradient-to-r from-[var(--neon-pink)] to-[var(--neon-cyan)] text-white'
                    }`}
                  >
                    {isPlaying ? (
                      <>
                        <span className="animate-pulse text-xl">■</span>
                        STOP PHONK
                      </>
                    ) : (
                      <>
                        <Music size={24} />
                        PLAY PHONK
                      </>
                    )}
                  </button>
                  <button 
                    onClick={() => setHeartCount(prev => prev + 1)}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--neon-pink)]/10 border border-[var(--neon-pink)]/30 text-[var(--neon-pink)] hover:bg-[var(--neon-pink)]/20 transition-all hover:scale-105 cursor-pointer"
                  >
                    <Heart size={16} fill={heartCount > 0 ? 'currentColor' : 'none'} />
                    <span className="font-bold">{heartCount}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Swap Button */}
            <div className="text-center">
              {swapInitiated ? (
                <div className="p-8 rounded-3xl bg-[var(--card)] border-2 border-[var(--neon-cyan)]/50">
                  <span className="text-6xl block mb-4 animate-float">🔄</span>
                  <p className="text-xl text-[var(--neon-cyan)] font-bold mb-4 neon-text">{currentReaction}</p>
                  <div className="w-full max-w-md mx-auto h-4 rounded-full bg-[var(--dark-2)] overflow-hidden">
                    <div className="h-full rounded-full progress-gradient animate-loading" />
                  </div>
                </div>
              ) : (
                <div>
                  <button
                    onClick={initiateSwap}
                    disabled={!yourBaby.name || !yourBaby.age}
                    className="btn-shine hover-pop px-12 py-5 rounded-full bg-gradient-to-r from-[var(--neon-pink)] via-[var(--neon-purple)] to-[var(--neon-cyan)] text-white font-black text-xl flex items-center gap-3 mx-auto transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer neon-glow"
                  >
                    <ArrowLeftRight size={24} />
                    Initiate Baby Swap
                  </button>
                  
                  {(!yourBaby.name || !yourBaby.age) && (
                    <p className="mt-4 text-sm text-[var(--neon-orange)] flex items-center justify-center gap-2">
                      <AlertTriangle size={16} />
                      Please fill in your baby's name and age first
                    </p>
                  )}
                  
                  <p className="mt-4 text-xs text-[var(--muted)]">
                    By clicking, you agree that this does absolutely nothing.
                  </p>
                </div>
              )}
            </div>
          </>
        ) : (
          /* HEARTWARMING MESSAGE SCREEN */
          <div className="relative">
            {/* Extra confetti orbs */}
            <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full bg-[var(--neon-pink)]/20 blur-3xl animate-orb-1" />
            <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-[var(--neon-cyan)]/20 blur-3xl animate-orb-2" />
            
            <div className="relative z-10 max-w-3xl mx-auto text-center">
              {/* Success animation */}
              <div className="mb-8">
                <div className="relative inline-block">
                  <span className="text-[120px] animate-float">💖</span>
                  <div className="absolute -top-4 -right-4">
                    <Sparkles size={32} className="text-[var(--neon-yellow)] sparkle" />
                  </div>
                  <div className="absolute -bottom-4 -left-4">
                    <Star size={28} className="text-[var(--neon-pink)] sparkle" style={{ animationDelay: '0.5s' }} />
                  </div>
                  <div className="absolute top-1/2 -right-8">
                    <Heart size={24} className="text-[var(--neon-cyan)] sparkle" style={{ animationDelay: '0.3s' }} />
                  </div>
                </div>
              </div>

              {/* Main Message */}
              <div className="p-8 md:p-12 rounded-3xl bg-[var(--card)]/90 backdrop-blur-xl border-2 border-[var(--neon-pink)]/50 shadow-2xl mb-8">
                <h2 className="font-serif text-4xl md:text-5xl font-bold gradient-text mb-8 leading-tight message-glow">
                  A Message From The Heart
                </h2>
                
                <div className="space-y-8 text-lg md:text-xl text-white leading-relaxed">
                  <p className="text-2xl md:text-3xl font-serif text-[var(--neon-yellow)] message-glow">
                    Your kid is your kid, and that's something special no matter what.
                  </p>
                  
                  <p>
                    No matter how they are, they are <span className="text-[var(--neon-pink)] font-bold">perfect in their own way</span>. 
                    Every child grows differently, learns differently, and shines in their own time.
                  </p>
                  
                  <p>
                    They don't need to be like anyone else to be worthy — <span className="text-[var(--neon-cyan)] font-bold">they already are</span>. 
                    Just by being themselves, they bring something unique into the world.
                  </p>
                  
                  <p className="text-2xl md:text-3xl font-serif text-[var(--neon-green)] message-glow">
                    With your support and love, they'll find their own path and make it meaningful in their own way.
                  </p>
                </div>

                <div className="mt-10 pt-8 border-t border-white/10">
                  <p className="text-lg text-[var(--muted)] italic">
                    "The only swap that matters is the exchange of love between parent and child."
                  </p>
                </div>
              </div>

              {/* Baby comparison */}
              <div className="grid md:grid-cols-2 gap-4 mb-8">
                <div className="p-6 rounded-2xl bg-[var(--card)] border-2 border-[var(--neon-green)]/50 text-center card-hover">
                  <div className="w-20 h-20 mx-auto rounded-full overflow-hidden gif-frame mb-3">
                    <Image 
                      src={babyMood === 'angry' ? BABY_GIFS.crying : babyMood === 'happy' ? BABY_GIFS.happy : BABY_GIFS.sleepy}
                      alt="Your baby"
                      width={80}
                      height={80}
                      className="w-full h-full object-cover"
                      unoptimized
                    />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[var(--neon-green)]">{yourBaby.name || 'Your Baby'}</h3>
                  <p className="text-sm text-[var(--muted)]">{yourBaby.age || 'Perfect just as they are'}</p>
                  <span className="inline-block mt-3 px-4 py-1.5 rounded-full text-xs font-bold bg-[var(--neon-green)]/20 text-[var(--neon-green)] border border-[var(--neon-green)]/50">
                    IRREPLACEABLE
                  </span>
                </div>
                <div className="p-6 rounded-2xl bg-[var(--card)] border-2 border-white/10 text-center opacity-60">
                  {selectedBaby.gifUrl ? (
                    <div className="w-20 h-20 mx-auto rounded-full overflow-hidden mb-3 grayscale">
                      <Image 
                        src={selectedBaby.gifUrl}
                        alt={selectedBaby.name}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                        unoptimized
                      />
                    </div>
                  ) : (
                    <span className="text-5xl mb-3 block grayscale">{selectedBaby.emoji}</span>
                  )}
                  <h3 className="font-serif text-xl font-bold text-[var(--muted)]">{selectedBaby.name}</h3>
                  <p className="text-sm text-[var(--muted)]">{selectedBaby.age}</p>
                  <span className="inline-block mt-3 px-4 py-1.5 rounded-full text-xs font-bold bg-white/5 text-[var(--muted)] border border-white/10">
                    Fictional Character
                  </span>
                </div>
              </div>

              {/* Achievement */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-[var(--neon-pink)]/20 via-[var(--neon-purple)]/20 to-[var(--neon-cyan)]/20 border-2 border-[var(--neon-yellow)]/50 mb-8 rainbow-border">
                <div className="flex items-center justify-center gap-4">
                  <Trophy size={32} className="text-[var(--neon-yellow)]" />
                  <div>
                    <p className="font-black text-xl text-white">Achievement Unlocked!</p>
                    <p className="text-sm text-[var(--muted)]">"Realized what truly matters" +∞ XP</p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center justify-center gap-4">
                <button 
                  onClick={() => {
                    setSwapComplete(false)
                    setSwapInitiated(false)
                  }}
                  className="btn-shine px-6 py-3 rounded-full bg-[var(--card)] text-white font-bold flex items-center gap-2 border-2 border-white/10 hover:border-[var(--neon-cyan)] transition-all hover-pop cursor-pointer"
                >
                  <RotateCcw size={18} />
                  Try Another Swap
                </button>
                <button 
                  onClick={() => router.push('/')}
                  className="btn-shine px-6 py-3 rounded-full bg-gradient-to-r from-[var(--neon-pink)] to-[var(--neon-cyan)] text-white font-bold flex items-center gap-2 transition-all hover-pop cursor-pointer"
                >
                  <Home size={18} />
                  Back to Home
                </button>
                <button 
                  onClick={triggerConfetti}
                  className="btn-shine px-6 py-3 rounded-full bg-[var(--neon-purple)] text-white font-bold flex items-center gap-2 transition-all hover-pop cursor-pointer neon-glow"
                >
                  <PartyPopper size={18} />
                  More Confetti
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Fun Stats */}
      <footer className="py-8 px-6 border-t border-white/10 bg-[var(--dark)]/80 relative z-10">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-6 text-xs text-[var(--muted)]">
          <span>Coffee consumed: <span className="text-[var(--neon-orange)] font-bold">{coffeeCount}</span></span>
          <span>Bugs reported: <span className="text-[var(--neon-purple)] font-bold">{bugReports}</span></span>
          <span>Hearts: <span className="text-[var(--neon-pink)] font-bold">{heartCount}</span></span>
          <span>Likes: <span className="text-[var(--neon-green)] font-bold">{likeCount}</span></span>
          <span>Dislikes: <span className="text-[var(--neon-red)] font-bold">{dislikeCount}</span></span>
          <span>Babies actually swapped: <span className="text-[var(--neon-yellow)] font-bold">0</span></span>
        </div>
      </footer>
    </main>
  )
}

// Loading component for Suspense
function SwapPageLoading() {
  return (
    <div className="min-h-screen animated-gradient-bg flex items-center justify-center">
      <div className="text-center">
        <span className="text-8xl animate-float block mb-4">👶</span>
        <p className="text-[var(--neon-cyan)] font-bold text-xl neon-text">Loading Swap Chamber...</p>
      </div>
    </div>
  )
}

export default function SwapPage() {
  return (
    <Suspense fallback={<SwapPageLoading />}>
      <SwapPageContent />
    </Suspense>
  )
}
