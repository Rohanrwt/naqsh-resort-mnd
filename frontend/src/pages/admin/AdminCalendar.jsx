import React, { useState, useEffect } from 'react'
import AdminLayout from '../../components/AdminLayout'
import { getCalendarData } from '../../utils/api'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, getDay, isSameDay, parseISO } from 'date-fns'

function AdminCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [calendarData, setCalendarData] = useState({ bookings: [], blockedDates: [], rooms: [] })
  const [loading, setLoading] = useState(true)

  const loadCalendarData = async () => {
    setLoading(true)
    try {
      const month = currentDate.getMonth() + 1
      const year = currentDate.getFullYear()
      const result = await getCalendarData(month, year)
      setCalendarData(result)
    } catch (err) {
      console.error('Failed to load calendar:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadCalendarData()
  }, [currentDate])

  const navigateMonth = (direction) => {
    const newDate = new Date(currentDate)
    newDate.setMonth(newDate.getMonth() + direction)
    setCurrentDate(newDate)
  }

  // Generate calendar days
  const monthStart = startOfMonth(currentDate)
  const monthEnd = endOfMonth(currentDate)
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd })
  
  // Add padding for start of month
  const startPadding = getDay(monthStart)
  const paddedDays = [
    ...Array(startPadding).fill(null),
    ...days
  ]

  // Get bookings for a specific day
  const getBookingsForDay = (day) => {
    if (!day) return []
    
    return calendarData.bookings.filter(booking => {
      const checkIn = parseISO(booking.checkIn)
      const checkOut = parseISO(booking.checkOut)
      return day >= checkIn && day < checkOut
    })
  }

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const today = new Date()

  return (
    <AdminLayout>
      <div className="admin-header">
        <h1>Calendar</h1>
      </div>

      <div className="calendar-container">
        <div className="calendar-header">
          <h2>{format(currentDate, 'MMMM yyyy')}</h2>
          <div className="calendar-nav">
            <button onClick={() => navigateMonth(-1)}>←</button>
            <button onClick={() => setCurrentDate(new Date())}>Today</button>
            <button onClick={() => navigateMonth(1)}>→</button>
          </div>
        </div>

        {/* Legend */}
        <div style={{ 
          display: 'flex', 
          gap: 'var(--space-md)',
          marginBottom: 'var(--space-md)',
          fontSize: '0.85rem'
        }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ 
              width: '12px', 
              height: '12px', 
              background: 'var(--color-forest-light)',
              borderRadius: '2px'
            }}></span>
            Room Booking
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ 
              width: '12px', 
              height: '12px', 
              background: 'var(--color-terracotta)',
              borderRadius: '2px'
            }}></span>
            Group Booking
          </span>
        </div>

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
          </div>
        ) : (
          <div className="calendar-grid">
            {/* Day headers */}
            {dayNames.map(day => (
              <div key={day} className="calendar-day-header">
                {day}
              </div>
            ))}

            {/* Calendar days */}
            {paddedDays.map((day, index) => {
              if (!day) {
                return <div key={`empty-${index}`} className="calendar-day other-month"></div>
              }

              const dayBookings = getBookingsForDay(day)
              const isToday = isSameDay(day, today)

              return (
                <div 
                  key={day.toISOString()} 
                  className={`calendar-day ${isToday ? 'today' : ''}`}
                >
                  <div className="calendar-date">
                    {format(day, 'd')}
                  </div>
                  {dayBookings.slice(0, 3).map((booking) => (
                    <div 
                      key={booking._id}
                      className={`calendar-booking ${booking.bookingType}`}
                      title={`${booking.guestDetails?.name} - ${booking.bookingId}`}
                    >
                      {booking.guestDetails?.name?.split(' ')[0] || 'Guest'}
                    </div>
                  ))}
                  {dayBookings.length > 3 && (
                    <div style={{ fontSize: '0.7rem', color: 'var(--color-earth-light)' }}>
                      +{dayBookings.length - 3} more
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Room Availability Summary */}
      <div style={{ marginTop: 'var(--space-xl)' }}>
        <h3 style={{ marginBottom: 'var(--space-md)' }}>Quick Stats for {format(currentDate, 'MMMM yyyy')}</h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 'var(--space-md)'
        }}>
          <div className="stat-card">
            <h3>Total Bookings</h3>
            <div className="stat-value">{calendarData.bookings.length}</div>
          </div>
          <div className="stat-card">
            <h3>Room Bookings</h3>
            <div className="stat-value">
              {calendarData.bookings.filter(b => b.bookingType === 'room').length}
            </div>
          </div>
          <div className="stat-card">
            <h3>Group Bookings</h3>
            <div className="stat-value">
              {calendarData.bookings.filter(b => b.bookingType === 'group').length}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

export default AdminCalendar
