import axios from 'axios'

const UNSPLASH_ACCESS_KEY = 'LGb5pAoJkPl2KArxL0dimdalqE_84mySDGpIY1eqNOA'
const BASE_URL = 'https://api.unsplash.com'

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`
  }
})

// Add request interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error)
    throw error
  }
)

export const unsplashApi = {
  // Get random photos
  getPhotos: async (page = 1, perPage = 30) => {
    try {
      const response = await api.get('/photos', {
        params: {
          page,
          per_page: perPage,
          order_by: 'popular'
        }
      })
      return response.data
    } catch (error) {
      throw new Error('Failed to fetch photos')
    }
  },

  // Search photos
  searchPhotos: async (query, page = 1, perPage = 30) => {
    try {
      const response = await api.get('/search/photos', {
        params: {
          query,
          page,
          per_page: perPage,
          order_by: 'relevant'
        }
      })
      return response.data.results
    } catch (error) {
      throw new Error('Failed to search photos')
    }
  },

  // Get photos by category
  getPhotosByCategory: async (category, page = 1, perPage = 30) => {
    try {
      const response = await api.get('/search/photos', {
        params: {
          query: category,
          page,
          per_page: perPage,
          order_by: 'popular'
        }
      })
      return response.data.results
    } catch (error) {
      throw new Error(`Failed to fetch ${category} photos`)
    }
  },

  // Get photo details
  getPhotoDetails: async (photoId) => {
    try {
      const response = await api.get(`/photos/${photoId}`)
      return response.data
    } catch (error) {
      throw new Error('Failed to fetch photo details')
    }
  },

  // Get collections
  getCollections: async (page = 1, perPage = 10) => {
    try {
      const response = await api.get('/collections', {
        params: {
          page,
          per_page: perPage
        }
      })
      return response.data
    } catch (error) {
      throw new Error('Failed to fetch collections')
    }
  },

  // Get collection photos
  getCollectionPhotos: async (collectionId, page = 1, perPage = 30) => {
    try {
      const response = await api.get(`/collections/${collectionId}/photos`, {
        params: {
          page,
          per_page: perPage
        }
      })
      return response.data
    } catch (error) {
      throw new Error('Failed to fetch collection photos')
    }
  },

  // Download photo (track download)
  downloadPhoto: async (photoId) => {
    try {
      const response = await api.get(`/photos/${photoId}/download`)
      return response.data.url
    } catch (error) {
      throw new Error('Failed to get download URL')
    }
  }
}

export default unsplashApi
