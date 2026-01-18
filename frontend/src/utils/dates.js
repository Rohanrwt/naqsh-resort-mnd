import { format, parseISO, differenceInDays, isWeekend, addDays } from 'date-fns'

export const formatDate = (date, formatStr = 'MMM dd, yyyy') => {
  if (!date) return ''
  const d = typeof date === 'string' ? parseISO(date) : date
  return format(d, formatStr)
}

export const formatDateRange = (checkIn, checkOut) => {
  const start = typeof checkIn === 'string' ? parseISO(checkIn) : checkIn
  const end = typeof checkOut === 'string' ? parseISO(checkOut) : checkOut
  
  if (start.getMonth() === end.getMonth()) {
    return `${format(start, 'MMM d')} - ${format(end, 'd, yyyy')}`
  }
  return `${format(start, 'MMM d')} - ${format(end, 'MMM d, yyyy')}`
}

export const getNights = (checkIn, checkOut) => {
  const start = typeof checkIn === 'string' ? parseISO(checkIn) : checkIn
  const end = typeof checkOut === 'string' ? parseISO(checkOut) : checkOut
  return differenceInDays(end, start)
}

export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(price)
}

export const isWeekendDate = (date) => {
  const d = typeof date === 'string' ? parseISO(date) : date
  const day = d.getDay()
  return day === 5 || day === 6 // Friday or Saturday
}

export const getTodayString = () => {
  return format(new Date(), 'yyyy-MM-dd')
}

export const getTomorrowString = () => {
  return format(addDays(new Date(), 1), 'yyyy-MM-dd')
}

export const getMinCheckoutDate = (checkInDate) => {
  if (!checkInDate) return getTomorrowString()
  const checkIn = typeof checkInDate === 'string' ? parseISO(checkInDate) : checkInDate
  return format(addDays(checkIn, 1), 'yyyy-MM-dd')
}
