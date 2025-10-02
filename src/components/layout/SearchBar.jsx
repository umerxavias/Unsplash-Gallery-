import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search, X, Sparkles, TrendingUp } from 'lucide-react'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { useGalleryStore } from '../../stores/galleryStore'
import { cn } from '../../utils/cn'

const TRENDING_SEARCHES = [
  'Nature', 'Architecture', 'Portrait', 'Street Photography', 
  'Landscape', 'Abstract', 'Technology', 'Travel', 'Food', 'Animals'
]

const SEARCH_SUGGESTIONS = [
  'Sunset over mountains',
  'Urban city lights',
  'Minimalist design',
  'Ocean waves',
  'Forest pathway',
  'Modern architecture',
  'Vintage cars',
  'Coffee and books'
]

export const SearchBar = () => {
  const [localQuery, setLocalQuery] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [suggestions, setSuggestions] = useState([])
  const { searchQuery, setSearchQuery } = useGalleryStore()

  useEffect(() => {
    setLocalQuery(searchQuery)
  }, [searchQuery])

  useEffect(() => {
    if (localQuery.length > 0) {
      const filtered = SEARCH_SUGGESTIONS.filter(suggestion =>
        suggestion.toLowerCase().includes(localQuery.toLowerCase())
      )
      setSuggestions(filtered.slice(0, 5))
    } else {
      setSuggestions([])
    }
  }, [localQuery])

  const handleSearch = (query = localQuery) => {
    if (query.trim()) {
      setSearchQuery(query.trim())
      setShowSuggestions(false)
    }
  }

  const handleClear = () => {
    setLocalQuery('')
    setSearchQuery('')
    setShowSuggestions(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch()
    } else if (e.key === 'Escape') {
      setShowSuggestions(false)
    }
  }

  const handleTrendingClick = (trend) => {
    setLocalQuery(trend)
    handleSearch(trend)
  }

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      {/* Main search input */}
      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        
        <Input
          type="text"
          placeholder="Search for amazing photos..."
          value={localQuery}
          onChange={(e) => setLocalQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setShowSuggestions(true)}
          className={cn(
            "pl-12 pr-20 h-12 text-base",
            "bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm",
            "border-gray-200/50 dark:border-gray-700/50",
            "focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500/50",
            "transition-all duration-200"
          )}
        />
        
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
          {localQuery && (
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8 text-gray-400 hover:text-gray-600"
              onClick={handleClear}
            >
              <X className="h-4 w-4" />
            </Button>
          )}
          
          <Button
            size="sm"
            variant="gradient"
            className="h-8 px-4"
            onClick={() => handleSearch()}
          >
            Search
          </Button>
        </div>
      </div>

      {/* Suggestions dropdown */}
      {showSuggestions && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className={cn(
            "absolute top-full left-0 right-0 mt-2 z-50",
            "bg-white dark:bg-gray-900 rounded-lg shadow-xl border border-gray-200/50 dark:border-gray-700/50",
            "backdrop-blur-sm overflow-hidden"
          )}
        >
          {/* Search suggestions */}
          {suggestions.length > 0 && (
            <div className="p-4 border-b border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="h-4 w-4 text-purple-500" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Suggestions
                </span>
              </div>
              <div className="space-y-1">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    className={cn(
                      "w-full text-left px-3 py-2 rounded-md text-sm",
                      "hover:bg-gray-100 dark:hover:bg-gray-800",
                      "transition-colors duration-150"
                    )}
                    onClick={() => handleSearch(suggestion)}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Trending searches */}
          <div className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="h-4 w-4 text-orange-500" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Trending
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {TRENDING_SEARCHES.map((trend, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="cursor-pointer hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
                  onClick={() => handleTrendingClick(trend)}
                >
                  {trend}
                </Badge>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Backdrop to close suggestions */}
      {showSuggestions && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowSuggestions(false)}
        />
      )}
    </div>
  )
}
