import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  X, 
  Heart, 
  Download, 
  Share2, 
  Info, 
  User, 
  Calendar, 
  Camera, 
  MapPin,
  Eye,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from '../ui/dialog'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { Card, CardContent } from '../ui/card'
import { useGalleryStore } from '../../stores/galleryStore'
import { cn } from '../../utils/cn'

export const PhotoModal = ({ photo, isOpen, onClose, onNavigate }) => {
  const [imageLoaded, setImageLoaded] = useState(false)
  const [showInfo, setShowInfo] = useState(false)
  const { toggleFavorite, isPhotoFavorite } = useGalleryStore()
  
  const isFavorite = isPhotoFavorite(photo?.id)

  useEffect(() => {
    if (isOpen && photo) {
      setImageLoaded(false)
    }
  }, [isOpen, photo])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return
      
      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault()
          onNavigate?.('prev')
          break
        case 'ArrowRight':
          e.preventDefault()
          onNavigate?.('next')
          break
        case 'Escape':
          onClose()
          break
        case 'i':
        case 'I':
          setShowInfo(!showInfo)
          break
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onNavigate, onClose, showInfo])

  if (!photo) return null

  const handleFavoriteClick = () => {
    toggleFavorite(photo)
  }

  const handleDownload = async () => {
    try {
      const link = document.createElement('a')
      link.href = photo.urls.full
      link.download = `lumina-${photo.id}.jpg`
      link.target = '_blank'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } catch (error) {
      console.error('Download failed:', error)
    }
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Photo by ${photo.user.name}`,
          text: photo.alt_description || 'Beautiful photo from Lumina Gallery',
          url: photo.links.html
        })
      } catch (error) {
        console.log('Share cancelled')
      }
    } else {
      // Fallback to clipboard
      navigator.clipboard.writeText(photo.links.html)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-7xl w-full h-[90vh] p-0 bg-black/95 border-0">
        <div className="relative w-full h-full flex">
          {/* Navigation buttons */}
          {onNavigate && (
            <>
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-4 top-1/2 -translate-y-1/2 z-50 h-12 w-12 bg-black/50 hover:bg-black/70 text-white border-white/20"
                onClick={() => onNavigate('prev')}
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 top-1/2 -translate-y-1/2 z-50 h-12 w-12 bg-black/50 hover:bg-black/70 text-white border-white/20"
                onClick={() => onNavigate('next')}
              >
                <ChevronRight className="h-6 w-6" />
              </Button>
            </>
          )}

          {/* Main image area */}
          <div className="flex-1 flex items-center justify-center p-8">
            <div className="relative max-w-full max-h-full">
              {!imageLoaded && (
                <div className="absolute inset-0 bg-gray-800 animate-pulse rounded-lg" />
              )}
              
              <motion.img
                src={photo.urls.regular}
                alt={photo.alt_description || 'Photo'}
                className={cn(
                  "max-w-full max-h-full object-contain rounded-lg shadow-2xl",
                  imageLoaded ? "opacity-100" : "opacity-0"
                )}
                onLoad={() => setImageLoaded(true)}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: imageLoaded ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          {/* Action bar */}
          <div className="absolute top-4 right-4 flex items-center gap-2 z-50">
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 bg-black/50 hover:bg-black/70 text-white border-white/20"
              onClick={() => setShowInfo(!showInfo)}
            >
              <Info className="h-4 w-4" />
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "h-10 w-10 bg-black/50 hover:bg-black/70 border-white/20",
                isFavorite ? "text-red-400" : "text-white"
              )}
              onClick={handleFavoriteClick}
            >
              <Heart className={cn("h-4 w-4", isFavorite && "fill-current")} />
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 bg-black/50 hover:bg-black/70 text-white border-white/20"
              onClick={handleShare}
            >
              <Share2 className="h-4 w-4" />
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 bg-black/50 hover:bg-black/70 text-white border-white/20"
              onClick={handleDownload}
            >
              <Download className="h-4 w-4" />
            </Button>
          </div>

          {/* Info panel */}
          <AnimatePresence>
            {showInfo && (
              <motion.div
                initial={{ x: 400, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 400, opacity: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="w-96 bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-700 overflow-y-auto"
              >
                <div className="p-6 space-y-6">
                  {/* Author info */}
                  <div className="flex items-center gap-4">
                    <img
                      src={photo.user.profile_image?.medium}
                      alt={photo.user.name}
                      className="w-12 h-12 rounded-full ring-2 ring-purple-500/20"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                        {photo.user.name}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        @{photo.user.username}
                      </p>
                      {photo.user.bio && (
                        <p className="text-xs text-gray-600 dark:text-gray-300 mt-1">
                          {photo.user.bio}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Photo stats */}
                  <Card>
                    <CardContent className="p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm">
                          <Eye className="h-4 w-4 text-gray-500" />
                          <span>{photo.views?.toLocaleString() || '0'} views</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Heart className="h-4 w-4 text-red-500" />
                          <span>{photo.likes?.toLocaleString() || '0'} likes</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                        <Calendar className="h-4 w-4" />
                        <span>Published {new Date(photo.created_at).toLocaleDateString()}</span>
                      </div>
                      
                      {photo.location?.name && (
                        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                          <MapPin className="h-4 w-4" />
                          <span>{photo.location.name}</span>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Camera info */}
                  {photo.exif && (
                    <Card>
                      <CardContent className="p-4 space-y-2">
                        <div className="flex items-center gap-2 text-sm font-medium">
                          <Camera className="h-4 w-4" />
                          <span>Camera Details</span>
                        </div>
                        
                        <div className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                          {photo.exif.make && (
                            <div>Camera: {photo.exif.make} {photo.exif.model}</div>
                          )}
                          {photo.exif.focal_length && (
                            <div>Focal Length: {photo.exif.focal_length}mm</div>
                          )}
                          {photo.exif.aperture && (
                            <div>Aperture: f/{photo.exif.aperture}</div>
                          )}
                          {photo.exif.exposure_time && (
                            <div>Exposure: {photo.exif.exposure_time}s</div>
                          )}
                          {photo.exif.iso && (
                            <div>ISO: {photo.exif.iso}</div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Tags */}
                  {photo.tags && photo.tags.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="text-sm font-medium">Tags</h4>
                      <div className="flex flex-wrap gap-2">
                        {photo.tags.map((tag, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {tag.title}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Description */}
                  {photo.description && (
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium">Description</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        {photo.description}
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  )
}
