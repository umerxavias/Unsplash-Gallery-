import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Code, Sparkles, Github, Mail, User } from 'lucide-react'
import { cn } from '../../utils/cn'

export const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className={cn(
      "relative mt-20 border-t border-gray-200/50 dark:border-gray-700/50",
      "bg-gradient-to-r from-gray-50 via-white to-purple-50/30",
      "dark:from-gray-900 dark:via-gray-900 dark:to-purple-900/20"
    )}>
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gradient">Lumina Gallery</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Discover Amazing Photos
                </p>
              </div>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 max-w-sm">
              A modern, advanced photo gallery application showcasing stunning photography 
              from around the world with cutting-edge web technologies.
            </p>
          </motion.div>

          {/* Features Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4"
          >
            <h4 className="font-semibold text-gray-900 dark:text-gray-100">Features</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
                Advanced Search & Filters
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
                Favorites & Collections
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
                Multiple View Modes
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
                Dark/Light Theme
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
                Keyboard Shortcuts
              </li>
            </ul>
          </motion.div>

          {/* Developer Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-4"
          >
            <h4 className="font-semibold text-gray-900 dark:text-gray-100">Developer</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg border border-gray-200/50 dark:border-gray-700/50">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                  <User className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-gray-100">Umer Khan</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Student ID: 402280</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <Mail className="h-4 w-4" />
                <span>umer.khan.402280@example.com</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="pt-8 border-t border-gray-200/50 dark:border-gray-700/50"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <span>© {currentYear} Lumina Gallery.</span>
              <span>Created by</span>
              <span className="font-medium text-purple-600 dark:text-purple-400">Umer Khan (402280)</span>
              <span>with</span>
              <Heart className="h-4 w-4 text-red-500 fill-current" />
            </div>

            {/* Tech Stack */}
            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
              <Code className="h-4 w-4" />
              <span>Built with React, TailwindCSS & Framer Motion</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
