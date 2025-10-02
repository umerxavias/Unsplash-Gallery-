import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Menu, 
  X, 
  Sun, 
  Moon, 
  Heart, 
  Grid3X3, 
  List, 
  Columns, 
  Settings,
  User,
  Bookmark,
  Download,
  Sparkles
} from 'lucide-react'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '../ui/dialog'
import { useGalleryStore } from '../../stores/galleryStore'
import { cn } from '../../utils/cn'

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { 
    theme, 
    toggleTheme, 
    viewMode, 
    setViewMode, 
    favorites,
    collections 
  } = useGalleryStore()

  const viewModeOptions = [
    { value: 'grid', icon: Grid3X3, label: 'Grid' },
    { value: 'masonry', icon: Columns, label: 'Masonry' },
    { value: 'list', icon: List, label: 'List' }
  ]

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "sticky top-0 z-50 w-full",
        "bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl",
        "border-b border-gray-200/50 dark:border-gray-700/50"
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3"
          >
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-orange-400 rounded-full animate-pulse" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-gradient">
                Lumina Gallery
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400 -mt-1">
                Discover Amazing Photos
              </p>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4">
            {/* View Mode Toggle */}
            <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
              {viewModeOptions.map(({ value, icon: Icon, label }) => (
                <Button
                  key={value}
                  size="sm"
                  variant={viewMode === value ? "default" : "ghost"}
                  className={cn(
                    "h-8 w-8 p-0",
                    viewMode === value && "bg-white dark:bg-gray-700 shadow-sm"
                  )}
                  onClick={() => setViewMode(value)}
                  title={label}
                >
                  <Icon className="h-4 w-4" />
                </Button>
              ))}
            </div>

            {/* Favorites */}
            <Button
              variant="ghost"
              size="sm"
              className="relative"
              title="Favorites"
            >
              <Heart className="h-4 w-4" />
              {favorites.length > 0 && (
                <Badge 
                  variant="destructive" 
                  className="absolute -top-2 -right-2 h-5 w-5 p-0 text-xs flex items-center justify-center"
                >
                  {favorites.length}
                </Badge>
              )}
            </Button>

            {/* Collections */}
            <Button
              variant="ghost"
              size="sm"
              className="relative"
              title="Collections"
            >
              <Bookmark className="h-4 w-4" />
              {collections.length > 0 && (
                <Badge 
                  variant="secondary" 
                  className="absolute -top-2 -right-2 h-5 w-5 p-0 text-xs flex items-center justify-center"
                >
                  {collections.length}
                </Badge>
              )}
            </Button>

            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              className="relative overflow-hidden"
              title="Toggle Theme"
            >
              <motion.div
                initial={false}
                animate={{ rotate: theme === 'dark' ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {theme === 'light' ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </motion.div>
            </Button>

            {/* Settings */}
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="ghost" size="sm" title="Settings">
                  <Settings className="h-4 w-4" />
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Settings</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium">View Mode</h4>
                    <div className="flex gap-2">
                      {viewModeOptions.map(({ value, icon: Icon, label }) => (
                        <Button
                          key={value}
                          size="sm"
                          variant={viewMode === value ? "default" : "outline"}
                          onClick={() => setViewMode(value)}
                          className="flex items-center gap-2"
                        >
                          <Icon className="h-4 w-4" />
                          {label}
                        </Button>
                      ))}
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium">Statistics</h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Heart className="h-4 w-4 text-red-500" />
                        <span>{favorites.length} Favorites</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Bookmark className="h-4 w-4 text-blue-500" />
                        <span>{collections.length} Collections</span>
                      </div>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-gray-200 dark:border-gray-700 py-4"
          >
            <div className="space-y-4">
              {/* View Mode */}
              <div>
                <h4 className="text-sm font-medium mb-2">View Mode</h4>
                <div className="flex gap-2">
                  {viewModeOptions.map(({ value, icon: Icon, label }) => (
                    <Button
                      key={value}
                      size="sm"
                      variant={viewMode === value ? "default" : "outline"}
                      onClick={() => setViewMode(value)}
                      className="flex items-center gap-2"
                    >
                      <Icon className="h-4 w-4" />
                      {label}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex items-center justify-between">
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex items-center gap-2"
                >
                  <Heart className="h-4 w-4" />
                  Favorites ({favorites.length})
                </Button>
                
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex items-center gap-2"
                >
                  <Bookmark className="h-4 w-4" />
                  Collections ({collections.length})
                </Button>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleTheme}
                  className="flex items-center gap-2"
                >
                  {theme === 'light' ? (
                    <>
                      <Sun className="h-4 w-4" />
                      Light
                    </>
                  ) : (
                    <>
                      <Moon className="h-4 w-4" />
                      Dark
                    </>
                  )}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.header>
  )
}
