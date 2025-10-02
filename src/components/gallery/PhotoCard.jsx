import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Download, Eye, User, Calendar, Camera } from 'lucide-react'
import { Card } from '../ui/card'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { useGalleryStore } from '../../stores/galleryStore'
import { cn } from '../../utils/cn'

export const PhotoCard = ({ photo, index, onImageClick }) => {
  const [imageLoaded, setImageLoaded] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const { toggleFavorite, isPhotoFavorite } = useGalleryStore()
  
  const isFavorite = isPhotoFavorite(photo.id)

  const handleFavoriteClick = (e) => {
    e.stopPropagation()
    toggleFavorite(photo)
  }

  const handleDownload = async (e) => {
    e.stopPropagation()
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

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.05,
        ease: "easeOut"
      }}
      whileHover={{ y: -8 }}
      className="group"
    >
      <Card 
        className={cn(
          "overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20",
          "bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800",
          "border-0 ring-1 ring-gray-200/50 dark:ring-gray-700/50 hover:ring-purple-500/30"
        )}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => onImageClick(photo)}
      >
        <div className="relative aspect-[4/5] overflow-hidden">
          {/* Loading placeholder */}
          {!imageLoaded && (
            <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 animate-pulse" />
          )}
          
          {/* Main image */}
          <motion.img
            src={photo.urls.small}
            alt={photo.alt_description || 'Unsplash photo'}
            className={cn(
              "w-full h-full object-cover transition-all duration-700",
              imageLoaded ? "opacity-100" : "opacity-0",
              "group-hover:scale-110"
            )}
            onLoad={() => setImageLoaded(true)}
            loading="lazy"
          />

          {/* Gradient overlay */}
          <div className={cn(
            "absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent",
            "opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          )} />

          {/* Action buttons overlay */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ 
              opacity: isHovered ? 1 : 0, 
              y: isHovered ? 0 : 20 
            }}
            transition={{ duration: 0.2 }}
            className="absolute top-3 right-3 flex flex-col gap-2"
          >
            <Button
              size="icon"
              variant="secondary"
              className={cn(
                "h-8 w-8 backdrop-blur-md bg-white/20 border-white/30 hover:bg-white/30",
                isFavorite && "bg-red-500/80 hover:bg-red-500 text-white"
              )}
              onClick={handleFavoriteClick}
            >
              <Heart className={cn("h-4 w-4", isFavorite && "fill-current")} />
            </Button>
            
            <Button
              size="icon"
              variant="secondary"
              className="h-8 w-8 backdrop-blur-md bg-white/20 border-white/30 hover:bg-white/30"
              onClick={handleDownload}
            >
              <Download className="h-4 w-4" />
            </Button>
          </motion.div>

          {/* Stats overlay */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ 
              opacity: isHovered ? 1 : 0, 
              y: isHovered ? 0 : 10 
            }}
            transition={{ duration: 0.2, delay: 0.1 }}
            className="absolute bottom-3 left-3 right-3"
          >
            <div className="flex items-center justify-between text-white text-xs">
              <div className="flex items-center gap-2">
                <Eye className="h-3 w-3" />
                <span>{photo.views?.toLocaleString() || '0'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="h-3 w-3" />
                <span>{photo.likes?.toLocaleString() || '0'}</span>
              </div>
            </div>
          </motion.div>

          {/* Quality badge */}
          {photo.premium && (
            <Badge 
              variant="gradient" 
              className="absolute top-3 left-3 text-xs"
            >
              Premium
            </Badge>
          )}
        </div>

        {/* Card footer */}
        <div className="p-4 space-y-3">
          {/* Author info */}
          <div className="flex items-center gap-3">
            <img
              src={photo.user.profile_image?.small}
              alt={photo.user.name}
              className="w-8 h-8 rounded-full ring-2 ring-purple-500/20"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                {photo.user.name}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                @{photo.user.username}
              </p>
            </div>
          </div>

          {/* Photo metadata */}
          <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-1">
              <Camera className="h-3 w-3" />
              <span>{photo.exif?.make || 'Unknown'}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>{new Date(photo.created_at).toLocaleDateString()}</span>
            </div>
          </div>

          {/* Tags */}
          {photo.tags && photo.tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {photo.tags.slice(0, 3).map((tag, tagIndex) => (
                <Badge 
                  key={tagIndex} 
                  variant="secondary" 
                  className="text-xs px-2 py-0.5"
                >
                  {tag.title}
                </Badge>
              ))}
              {photo.tags.length > 3 && (
                <Badge variant="outline" className="text-xs px-2 py-0.5">
                  +{photo.tags.length - 3}
                </Badge>
              )}
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  )
}
