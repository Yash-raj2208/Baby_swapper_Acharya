'use client'

import { useState } from 'react'
import { Plus, X, Sparkles, Wand2 } from 'lucide-react'

interface CustomizeKeywordsProps {
  customKeywords: string[]
  setCustomKeywords: (keywords: string[]) => void
  onApplyFilter: () => void
}

// Suggested custom keywords - these match bio data, tags, and traits
const SUGGESTED_KEYWORDS = [
  // Bio matches
  'Chaos',
  'Sleep',
  'Crying',
  'Genius',
  'Zen',
  'Coding',
  'COBOL',
  'Segfault',
  'Percentile',
  'Gibberish',
  // Behavior matches 
  'Quiet baby',
  'High energy',
  'Good sleeper',
  'Tech prodigy',
  'Musical talent',
  'Calm temperament',
  'Independent',
  'Low maintenance',
  'Artistic',
  'Food critic',
  // Special keywords
  'Dolby Atmos',
  'Existential',
  'Hedge fund',
  'E minor',
]

export function CustomizeKeywords({
  customKeywords,
  setCustomKeywords,
  onApplyFilter,
}: CustomizeKeywordsProps) {
  const [inputValue, setInputValue] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)

  const addKeyword = (keyword: string) => {
    const trimmed = keyword.trim()
    if (trimmed && !customKeywords.includes(trimmed)) {
      setCustomKeywords([...customKeywords, trimmed])
    }
    setInputValue('')
  }

  const removeKeyword = (keyword: string) => {
    setCustomKeywords(customKeywords.filter((k) => k !== keyword))
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addKeyword(inputValue)
    }
  }

  const filteredSuggestions = SUGGESTED_KEYWORDS.filter(
    (s) => !customKeywords.includes(s) && s.toLowerCase().includes(inputValue.toLowerCase())
  )

  return (
    <div className="card-hover p-6 rounded-2xl bg-[var(--card)] border-2 border-white/10 hover:border-[var(--neon-purple)]/50 transition-all">
      <div className="flex items-start gap-4 mb-5">
        <div className="p-3 rounded-xl bg-gradient-to-br from-[var(--neon-purple)]/20 to-[var(--neon-pink)]/20 border border-[var(--neon-purple)]/50">
          <Wand2 className="text-[var(--neon-purple)]" size={24} />
        </div>
        <div>
          <h3 className="font-serif text-lg font-bold text-white">
            Customize Your Requirements
          </h3>
          <p className="text-sm text-[var(--muted)]">Add your own keywords to find the perfect baby match</p>
        </div>
      </div>

      {/* Input with suggestions */}
      <div className="relative mb-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value)
              setShowSuggestions(true)
            }}
            onFocus={() => setShowSuggestions(true)}
            onKeyDown={handleKeyDown}
            placeholder="Type your requirement (e.g., 'Good sleeper', 'Musical')"
            className="flex-1 bg-[var(--dark-2)] border-2 border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-[var(--muted)] outline-none focus:border-[var(--neon-purple)] transition-colors"
          />
          <button
            onClick={() => addKeyword(inputValue)}
            disabled={!inputValue.trim()}
            className="btn-shine px-4 py-3 rounded-xl bg-[var(--neon-purple)] text-white font-bold text-sm flex items-center gap-2 transition-all hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            <Plus size={16} />
            Add
          </button>
        </div>

        {/* Suggestions Dropdown */}
        {showSuggestions && filteredSuggestions.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 p-2 rounded-xl bg-[var(--card)] border-2 border-[var(--neon-purple)]/30 shadow-xl z-10 max-h-48 overflow-y-auto">
            <div className="text-[10px] text-[var(--muted)] px-2 py-1 font-bold uppercase tracking-wider">
              Suggestions
            </div>
            {filteredSuggestions.slice(0, 8).map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => {
                  addKeyword(suggestion)
                  setShowSuggestions(false)
                }}
                className="w-full px-4 py-2.5 text-left text-sm hover:bg-[var(--neon-purple)]/10 transition-colors flex items-center gap-2 rounded-lg text-white cursor-pointer"
              >
                <span className="text-[var(--neon-purple)]">+</span>
                {suggestion}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Added Keywords */}
      {customKeywords.length > 0 && (
        <div className="mb-4">
          <span className="text-xs text-[var(--muted)] mb-2 block">Your custom requirements:</span>
          <div className="flex flex-wrap gap-2">
            {customKeywords.map((keyword) => (
              <span
                key={keyword}
                className="group flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-[var(--neon-purple)]/20 to-[var(--neon-pink)]/20 border-2 border-[var(--neon-purple)]/50 text-[var(--neon-purple)] text-sm font-bold"
              >
                <Sparkles size={12} />
                {keyword}
                <button
                  onClick={() => removeKeyword(keyword)}
                  className="w-4 h-4 rounded-full bg-[var(--neon-purple)]/30 flex items-center justify-center hover:bg-[var(--neon-purple)]/50 transition-colors cursor-pointer"
                >
                  <X size={10} />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Quick Add Suggestions */}
      <div className="mb-4">
        <span className="text-xs text-[var(--muted)] mb-2 block">Quick add popular requirements:</span>
        <div className="flex flex-wrap gap-2">
          {SUGGESTED_KEYWORDS.filter((s) => !customKeywords.includes(s))
            .slice(0, 6)
            .map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => addKeyword(suggestion)}
                className="bg-[var(--dark-2)] border-2 border-white/10 text-[var(--muted)] px-3 py-1.5 rounded-full text-xs hover:border-[var(--neon-purple)] hover:text-[var(--neon-purple)] transition-all hover-bounce cursor-pointer"
              >
                + {suggestion}
              </button>
            ))}
        </div>
      </div>

      {/* Apply Filter Button */}
      {customKeywords.length > 0 && (
        <button
          onClick={onApplyFilter}
          className="btn-shine w-full py-3 rounded-xl bg-gradient-to-r from-[var(--neon-purple)] to-[var(--neon-pink)] text-white font-black flex items-center justify-center gap-2 transition-all hover:opacity-90 cursor-pointer neon-glow"
        >
          <Sparkles size={18} />
          Apply Custom Filter ({customKeywords.length} keywords)
        </button>
      )}
    </div>
  )
}
