import React from 'react'
import { motion } from 'framer-motion'
import { 
  Camera, 
  Building, 
  User, 
  Mountain, 
  Palette, 
  Car, 
  Utensils, 
  Plane,
  Heart,
  Zap,
  Globe,
  Sparkles
} from 'lucide-react'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { useGalleryStore } from '../../stores/galleryStore'
import { cn } from '../../utils/cn'

const CATEGORIES = [
  { 
    id: 'all', 
    name: 'All Photos', 
    icon: Globe, 
    color: 'from-purple-500 to-pink-500',
    description: 'Explore everything'
  },
  { 
    id: 'nature', 
    name: 'Nature', 
    icon: Mountain, 
    color: 'from-green-500 to-emerald-500',
    description: 'Landscapes & wildlife'
  },
  { 
    id: 'architecture', 
    name: 'Architecture', 
    icon: Building, 
    color: 'from-blue-500 to-cyan-500',
    description: 'Buildings & structures'
  },
  { 
    id: 'people', 
    name: 'People', 
    icon: User, 
    color: 'from-orange-500 to-red-500',
    description: 'Portraits & lifestyle'
  },
  { 
    id: 'abstract', 
    name: 'Abstract', 
    icon: Palette, 
    color: 'from-purple-500 to-indigo-500',
    description: 'Art & patterns'
  },
  { 
    id: 'technology', 
    name: 'Technology', 
    icon: Zap, 
    color: 'from-cyan-500 to-blue-500',
    description: 'Tech & innovation'
  },
  { 
    id: 'travel', 
    name: 'Travel', 
    icon: Plane, 
    color: 'from-teal-500 to-green-500',
    description: 'Places & adventures'
  },
  { 
    id: 'food', 
    name: 'Food', 
    icon: Utensils, 
    color: 'from-yellow-500 to-orange-500',
    description: 'Culinary delights'
  },
  { 
    id: 'street', 
    name: 'Street', 
    icon: Camera, 
    color: 'from-gray-500 to-slate-500',
    description: 'Urban photography'
  },
  { 
    id: 'cars', 
    name: 'Automotive', 
    icon: Car, 
    color: 'from-red-500 to-pink-500',
    description: 'Cars & vehicles'
  }
]

export const CategoryFilter = () => {
  const { selectedCategory, setSelectedCategory } = useGalleryStore()

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId)
  }

  return (
    <div className="w-full py-6">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <Sparkles className="h-5 w-5 text-purple-500" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Explore Categories
            </h2>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Discover photos by category or browse everything
          </p>
        </motion.div>

        {/* Desktop Categories */}
        <div className="hidden lg:grid grid-cols-5 gap-4 mb-6">
          {CATEGORIES.map((category, index) => {
            const Icon = category.icon
            const isSelected = selectedCategory === category.id
            
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  variant={isSelected ? "default" : "outline"}
                  className={cn(
                    "w-full h-auto p-4 flex flex-col items-center gap-3",
                    "transition-all duration-300 hover:shadow-lg",
                    isSelected && "ring-2 ring-purple-500/20 shadow-lg shadow-purple-500/20"
                  )}
                  onClick={() => handleCategoryChange(category.id)}
                >
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center",
                    isSelected 
                      ? "bg-white text-purple-600" 
                      : `bg-gradient-to-br ${category.color} text-white`
                  )}>
                    <Icon className="h-6 w-6" />
                  </div>
                  
                  <div className="text-center">
                    <div className="font-medium text-sm">
                      {category.name}
                    </div>
                    <div className="text-xs opacity-70 mt-1">
                      {category.description}
                    </div>
                  </div>
                </Button>
              </motion.div>
            )
          })}
        </div>

        {/* Mobile/Tablet Horizontal Scroll */}
        <div className="lg:hidden">
          <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
            {CATEGORIES.map((category, index) => {
              const Icon = category.icon
              const isSelected = selectedCategory === category.id
              
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="flex-shrink-0"
                >
                  <Button
                    variant={isSelected ? "default" : "outline"}
                    size="sm"
                    className={cn(
                      "flex items-center gap-2 whitespace-nowrap",
                      "transition-all duration-300",
                      isSelected && "ring-2 ring-purple-500/20 shadow-md"
                    )}
                    onClick={() => handleCategoryChange(category.id)}
                  >
                    <div className={cn(
                      "w-6 h-6 rounded-md flex items-center justify-center",
                      isSelected 
                        ? "bg-white text-purple-600" 
                        : `bg-gradient-to-br ${category.color} text-white`
                    )}>
                      <Icon className="h-3 w-3" />
                    </div>
                    {category.name}
                  </Button>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Active Category Info */}
        {selectedCategory !== 'all' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="flex items-center justify-center"
          >
            <Badge 
              variant="secondary" 
              className="flex items-center gap-2 px-4 py-2 text-sm"
            >
              <div className={cn(
                "w-4 h-4 rounded-full bg-gradient-to-br",
                CATEGORIES.find(cat => cat.id === selectedCategory)?.color
              )} />
              Showing {CATEGORIES.find(cat => cat.id === selectedCategory)?.name} photos
            </Badge>
          </motion.div>
        )}
      </div>
    </div>
  )
}
