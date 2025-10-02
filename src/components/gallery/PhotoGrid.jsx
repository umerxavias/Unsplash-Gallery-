import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PhotoCard } from './PhotoCard'
import { PhotoModal } from './PhotoModal'
import { useInfiniteScroll } from '../../hooks/useInfiniteScroll'
import { useGalleryStore } from '../../stores/galleryStore'
import { cn } from '../../utils/cn'

export const PhotoGrid = ({ photos, isLoading, hasNextPage, onLoadMore }) => {
  const [selectedPhoto, setSelectedPhoto] = useState(null)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const { viewMode } = useGalleryStore()
  
  const { ref } = useInfiniteScroll(onLoadMore, hasNextPage, isLoading)

  const handleImageClick = (photo) => {
    const index = photos.findIndex(p => p.id === photo.id)
    setSelectedPhoto(photo)
    setSelectedIndex(index)
  }

  const handleNavigate = (direction) => {
    if (!photos.length) return
    
    let newIndex
    if (direction === 'next') {
      newIndex = selectedIndex < photos.length - 1 ? selectedIndex + 1 : 0
    } else {
      newIndex = selectedIndex > 0 ? selectedIndex - 1 : photos.length - 1
    }
    
    setSelectedIndex(newIndex)
    setSelectedPhoto(photos[newIndex])
  }

  const gridConfig = useMemo(() => {
    switch (viewMode) {
      case 'masonry':
        return {
          className: "columns-1 sm:columns-2 lg:columns-3 xl:columns-4 2xl:columns-5 gap-4 space-y-4",
          itemClassName: "break-inside-avoid mb-4"
        }
      case 'list':
        return {
          className: "grid grid-cols-1 gap-6",
          itemClassName: ""
        }
      default: // grid
        return {
          className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6",
          itemClassName: ""
        }
    }
  }, [viewMode])

  if (!photos.length && !isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center py-20 text-center"
      >
        <div className="w-32 h-32 bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20 rounded-full flex items-center justify-center mb-6">
          <svg className="w-16 h-16 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
          No photos found
        </h3>
        <p className="text-gray-500 dark:text-gray-400 max-w-md">
          Try adjusting your search terms or browse different categories to discover amazing photos.
        </p>
      </motion.div>
    )
  }

  return (
    <>
      <div className={cn("w-full", gridConfig.className)}>
        <AnimatePresence>
          {photos.map((photo, index) => (
            <div key={photo.id} className={gridConfig.itemClassName}>
              <PhotoCard
                photo={photo}
                index={index}
                onImageClick={handleImageClick}
              />
            </div>
          ))}
        </AnimatePresence>
        
        {/* Loading indicator */}
        {isLoading && (
          <div className="col-span-full flex justify-center py-8">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Loading more photos...
              </span>
            </div>
          </div>
        )}
        
        {/* Infinite scroll trigger */}
        {hasNextPage && !isLoading && (
          <div ref={ref} className="col-span-full h-10" />
        )}
      </div>

      {/* Photo Modal */}
      <PhotoModal
        photo={selectedPhoto}
        isOpen={!!selectedPhoto}
        onClose={() => setSelectedPhoto(null)}
        onNavigate={photos.length > 1 ? handleNavigate : undefined}
      />
    </>
  )
}
