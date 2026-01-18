import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || '/api'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Add auth token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('adminToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('adminToken')
      if (window.location.pathname.startsWith('/admin') && 
          window.location.pathname !== '/admin') {
        window.location.href = '/admin'
      }
    }
    return Promise.reject(error)
  }
)

// Booking APIs
export const checkAvailability = async (checkIn, checkOut, bookingType = 'room') => {
  const response = await api.post('/bookings/check-availability', {
    checkIn,
    checkOut,
    bookingType
  })
  return response.data
}

export const createBooking = async (bookingData) => {
  const response = await api.post('/bookings', bookingData)
  return response.data
}

export const getBooking = async (bookingId) => {
  const response = await api.get(`/bookings/${bookingId}`)
  return response.data
}

export const getPricing = async () => {
  const response = await api.get('/bookings/pricing')
  return response.data
}

// Admin APIs
export const adminLogin = async (email, password) => {
  const response = await api.post('/admin/login', { email, password })
  return response.data
}

export const getAdminMe = async () => {
  const response = await api.get('/admin/me')
  return response.data
}

export const getDashboardStats = async () => {
  const response = await api.get('/admin/dashboard')
  return response.data
}

export const getAllBookings = async (params = {}) => {
  const response = await api.get('/bookings', { params })
  return response.data
}

export const updateBookingStatus = async (bookingId, data) => {
  const response = await api.put(`/bookings/${bookingId}/status`, data)
  return response.data
}

export const getCalendarData = async (month, year) => {
  const response = await api.get('/bookings/admin/calendar', {
    params: { month, year }
  })
  return response.data
}

export const blockDates = async (dates, blockType, roomId, reason) => {
  const response = await api.post('/admin/block-dates', {
    dates,
    blockType,
    roomId,
    reason
  })
  return response.data
}

export const unblockDates = async (dates) => {
  const response = await api.delete('/admin/block-dates', {
    data: { dates }
  })
  return response.data
}

export default api
