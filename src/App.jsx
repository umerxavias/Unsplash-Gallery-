import React, { useState, useEffect } from 'react'
import './App.css'

// Simple components without external dependencies
const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"></circle>
    <path d="m21 21-4.35-4.35"></path>
  </svg>
)

const GalleryIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M4 4h7V2a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm8 0h4V3h-2v1zm-2 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm0 2a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm8 8l-3-3-2 2-4-4-3 3v2h12v-2z"/>
  </svg>
)

const UmerIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1H5C3.9 1 3 1.9 3 3V21C3 22.1 3.9 23 5 23H19C20.1 23 21 22.1 21 21V9M19 9H15V5L19 9Z"/>
  </svg>
)

const HeartIcon = ({ filled = false }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
  </svg>
)

const DownloadIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="7,10 12,15 17,10"></polyline>
    <line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
)

// Main App Component
function App() {
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [favorites, setFavorites] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedPhoto, setSelectedPhoto] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const categories = [
    { id: 'all', name: 'All Photos' },
    { id: 'nature', name: 'Nature' },
    { id: 'architecture', name: 'Architecture' },
    { id: 'people', name: 'People' },
    { id: 'technology', name: 'Technology' },
    { id: 'travel', name: 'Travel' }
  ]

  // Fetch photos from Unsplash API
  const fetchPhotos = async (query = '', category = 'all') => {
    setLoading(true)
    try {
      const accessKey = 'LGb5pAoJkPl2KArxL0dimdalqE_84mySDGpIY1eqNOA'
      let url = `https://api.unsplash.com/photos?page=1&per_page=30&client_id=${accessKey}`
      
      if (query) {
        url = `https://api.unsplash.com/search/photos?page=1&per_page=30&query=${query}&client_id=${accessKey}`
      } else if (category !== 'all') {
        url = `https://api.unsplash.com/search/photos?page=1&per_page=30&query=${category}&client_id=${accessKey}`
      }

      const response = await fetch(url)
      const data = await response.json()
      
      if (query || category !== 'all') {
        setPhotos(data.results || [])
      } else {
        setPhotos(data || [])
      }
    } catch (error) {
      console.error('Error fetching photos:', error)
      setPhotos([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPhotos()
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    fetchPhotos(searchQuery)
  }

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId)
    setSearchQuery('')
    fetchPhotos('', categoryId)
  }

  const toggleFavorite = (photo) => {
    setFavorites(prev => {
      const isFavorite = prev.some(fav => fav.id === photo.id)
      if (isFavorite) {
        return prev.filter(fav => fav.id !== photo.id)
      } else {
        return [...prev, photo]
      }
    })
  }

  const isFavorite = (photoId) => {
    return favorites.some(fav => fav.id === photoId)
  }

  const downloadPhoto = async (photo) => {
    try {
      const link = document.createElement('a')
      link.href = photo.urls.full
      link.download = `umer-gallery-${photo.id}.jpg`
      link.target = '_blank'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } catch (error) {
      console.error('Download failed:', error)
    }
  }

  const openImageModal = (photo) => {
    setSelectedPhoto(photo)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedPhoto(null)
  }

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <div className="logo-icon">
                <GalleryIcon />
              </div>
    <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span>Umer Gallery</span>
                  <div style={{ 
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
                    color: 'white', 
                    padding: '2px 8px', 
                    borderRadius: '12px', 
                    fontSize: '0.6rem',
                    fontWeight: '600'
                  }}>
                    UG
                  </div>
                </div>
                <div style={{ fontSize: '0.7rem', opacity: 0.7 }}>Created by Umer Khan (ID: 402280)</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Discover Amazing Photos</h1>
          <p>
            Explore millions of high-quality photos from talented photographers around the world. 
            Find inspiration, download for free, and create something beautiful.
          </p>
          
          {/* Search Bar */}
          <div className="search-container">
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <div className="search-icon">
                  <SearchIcon />
                </div>
                <input
                  type="text"
                  placeholder="Search for amazing photos..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch(e)}
                  className="search-input"
                  style={{
                    width: '100%',
                    padding: '1rem 1rem 1rem 3rem',
                    border: '2px solid #e1e5e9',
                    borderRadius: '12px',
                    fontSize: '1rem',
                    background: 'white',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
                  }}
                />
              </div>
              <button 
                onClick={handleSearch} 
                className="btn btn-primary"
                style={{
                  padding: '1rem 2rem',
                  borderRadius: '12px',
                  border: 'none',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 20px rgba(102, 126, 234, 0.3)'
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = 'translateY(-2px)'
                  e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.4)'
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'translateY(0px)'
                  e.target.style.boxShadow = '0 4px 20px rgba(102, 126, 234, 0.3)'
                }}
              >
                Search
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container">
        <div className="categories">
          {categories.map(category => (
            <button
              key={category.id}
              className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => handleCategoryChange(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>
      </section>

      {/* Main Content */}
      <main className="container">
        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
          </div>
        ) : (
          <div className="photo-grid">
            {photos.map((photo, index) => {
              // Calculate natural aspect ratio for better sizing
              const aspectRatio = photo.height / photo.width;
              const baseWidth = 320;
              const calculatedHeight = Math.floor(baseWidth * aspectRatio);
              // Ensure minimum and maximum heights for better layout
              const finalHeight = Math.max(200, Math.min(500, calculatedHeight));
              
              return (
                <div key={photo.id} className="photo-card" onClick={() => openImageModal(photo)}>
                  <div className="photo-container">
                    <img
                      src={photo.urls.small}
                      alt={photo.alt_description || 'Photo'}
                      loading="lazy"
                      style={{
                        width: '100%',
                        height: `${finalHeight}px`,
                        objectFit: 'cover',
                        display: 'block'
                      }}
                    />
                  
                    {/* Hover overlay */}
                    <div className="photo-overlay">
                      <div className="photo-actions">
                        <button
                          className="action-btn favorite-btn"
                          onClick={(e) => {
                            e.stopPropagation()
                            toggleFavorite(photo)
                          }}
                          title="Like"
                        >
                          <HeartIcon filled={isFavorite(photo.id)} />
                        </button>
                        
                        <button
                          className="action-btn download-btn"
                          onClick={(e) => {
                            e.stopPropagation()
                            downloadPhoto(photo)
                          }}
                          title="Download"
                        >
                          <DownloadIcon />
                        </button>
                      </div>
                    </div>
                  </div>
                
                  <div className="photo-info">
                    <div className="photo-meta">
                      <span className="author-name">{photo.user.name}</span>
                      <div className="photo-stats">
                        <span className="likes-count">
                          <HeartIcon filled={isFavorite(photo.id)} />
                          {photo.likes?.toLocaleString() || 0}
                        </span>
                      </div>
                    </div>
                  </div>
              </div>
              )
            })}
          </div>
        )}

        {photos.length === 0 && !loading && (
          <div style={{ textAlign: 'center', padding: '4rem 0' }}>
            <h3>No photos found</h3>
            <p>Try adjusting your search terms or browse different categories.</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="logo-icon" style={{ margin: '0 auto 1rem', width: '50px', height: '50px' }}>
            <GalleryIcon />
          </div>
          <h3>Umer Gallery</h3>
          <p>A modern, advanced photo gallery application</p>
          <p>Created by <strong>Umer Khan</strong> (ID: 402280)</p>
          <p>Built with React, modern CSS, and the Unsplash API</p>
          <div style={{ marginTop: '2rem', fontSize: '0.9rem', opacity: 0.8 }}>
          </div>
        </div>
      </footer>

      {/* Image Modal */}
      {isModalOpen && selectedPhoto && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
            
            <div className="modal-image-container">
              <img
                src={selectedPhoto.urls.regular}
                alt={selectedPhoto.alt_description || 'Photo'}
                className="modal-image"
              />
            </div>
            
            <div className="modal-info">
              <div className="modal-header">
                <div className="uploader-info">
                  <div className="uploader-avatar">
                    {selectedPhoto.user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="uploader-details">
                    <span className="uploader-name">{selectedPhoto.user.name}</span>
                    <span className="uploader-username">@{selectedPhoto.user.username}</span>
                  </div>
                </div>
                
                <div className="modal-actions">
                  <button
                    className="modal-action-btn favorite-btn"
                    onClick={() => toggleFavorite(selectedPhoto)}
                  >
                    <HeartIcon filled={isFavorite(selectedPhoto.id)} />
                    {selectedPhoto.likes?.toLocaleString() || 0}
                  </button>
                  
                  <button
                    className="modal-action-btn download-btn"
                    onClick={() => downloadPhoto(selectedPhoto)}
                  >
                    <DownloadIcon />
                    Download
                  </button>
                </div>
              </div>
              
              {selectedPhoto.description && (
                <div className="modal-description">
                  <p>{selectedPhoto.description}</p>
                </div>
              )}
              
              <div className="modal-stats">
                <div className="stat-item">
                  <span className="stat-label">Views:</span>
                  <span className="stat-value">{selectedPhoto.views?.toLocaleString() || 'N/A'}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Likes:</span>
                  <span className="stat-value">{selectedPhoto.likes?.toLocaleString() || 0}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Downloads:</span>
                  <span className="stat-value">{selectedPhoto.downloads?.toLocaleString() || 'N/A'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
