import React, { useState, useEffect } from 'react'
import AdminLayout from '../../components/AdminLayout'
import { getAllBookings, updateBookingStatus } from '../../utils/api'
import { formatPrice, formatDate } from '../../utils/dates'

function AdminBookings() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    status: '',
    type: ''
  })
  const [selectedBooking, setSelectedBooking] = useState(null)
  const [updating, setUpdating] = useState(false)

  const loadBookings = async () => {
    setLoading(true)
    try {
      const params = {}
      if (filters.status) params.status = filters.status
      if (filters.type) params.type = filters.type
      
      const result = await getAllBookings(params)
      setBookings(result.bookings || [])
    } catch (err) {
      console.error('Failed to load bookings:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadBookings()
  }, [filters])

  const handleStatusUpdate = async (bookingId, updates) => {
    setUpdating(true)
    try {
      await updateBookingStatus(bookingId, updates)
      await loadBookings()
      setSelectedBooking(null)
    } catch (err) {
      console.error('Failed to update booking:', err)
      alert('Failed to update booking')
    } finally {
      setUpdating(false)
    }
  }

  return (
    <AdminLayout>
      <div className="admin-header">
        <h1>Bookings</h1>
      </div>

      {/* Filters */}
      <div style={{ 
        display: 'flex', 
        gap: 'var(--space-md)',
        marginBottom: 'var(--space-lg)'
      }}>
        <select
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          style={{
            padding: 'var(--space-sm) var(--space-md)',
            border: '1px solid var(--color-sand)',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--color-ivory)'
          }}
        >
          <option value="">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="cancelled">Cancelled</option>
          <option value="completed">Completed</option>
        </select>

        <select
          value={filters.type}
          onChange={(e) => setFilters({ ...filters, type: e.target.value })}
          style={{
            padding: 'var(--space-sm) var(--space-md)',
            border: '1px solid var(--color-sand)',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--color-ivory)'
          }}
        >
          <option value="">All Types</option>
          <option value="room">Room Bookings</option>
          <option value="group">Group Bookings</option>
        </select>

        <button 
          onClick={loadBookings}
          className="btn btn-secondary"
          style={{ marginLeft: 'auto' }}
        >
          Refresh
        </button>
      </div>

      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
        </div>
      ) : bookings.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📋</div>
          <p>No bookings found</p>
        </div>
      ) : (
        <div className="bookings-table-container">
          <table className="bookings-table">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Guest</th>
                <th>Type</th>
                <th>Dates</th>
                <th>Amount</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking._id}>
                  <td style={{ fontWeight: '500' }}>{booking.bookingId}</td>
                  <td>
                    <div>{booking.guestDetails?.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-earth-light)' }}>
                      {booking.guestDetails?.phone}
                    </div>
                  </td>
                  <td>
                    {booking.bookingType === 'group' 
                      ? 'Group' 
                      : booking.room?.name || 'Room'}
                  </td>
                  <td>
                    <div>{formatDate(booking.checkIn, 'MMM d')}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-earth-light)' }}>
                      to {formatDate(booking.checkOut, 'MMM d')}
                    </div>
                  </td>
                  <td>
                    <div>{formatPrice(booking.totalAmount)}</div>
                    {booking.advanceAmount > 0 && (
                      <div style={{ fontSize: '0.8rem', color: 'var(--color-forest)' }}>
                        Paid: {formatPrice(booking.advanceAmount)}
                      </div>
                    )}
                  </td>
                  <td>
                    <span className={`status-badge ${booking.paymentStatus}`}>
                      {booking.paymentStatus?.replace('_', ' ')}
                    </span>
                  </td>
                  <td>
                    <span className={`status-badge ${booking.bookingStatus}`}>
                      {booking.bookingStatus}
                    </span>
                  </td>
                  <td>
                    <button
                      onClick={() => setSelectedBooking(booking)}
                      className="btn btn-secondary"
                      style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}
                    >
                      Manage
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Booking Detail Modal */}
      {selectedBooking && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: 'var(--color-ivory)',
            padding: 'var(--space-xl)',
            borderRadius: 'var(--radius-lg)',
            maxWidth: '600px',
            width: '90%',
            maxHeight: '90vh',
            overflow: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-lg)' }}>
              <h2>Booking: {selectedBooking.bookingId}</h2>
              <button 
                onClick={() => setSelectedBooking(null)}
                style={{ 
                  background: 'none', 
                  border: 'none', 
                  fontSize: '1.5rem',
                  cursor: 'pointer'
                }}
              >
                ×
              </button>
            </div>

            {/* Guest Info */}
            <div style={{ marginBottom: 'var(--space-lg)' }}>
              <h4 style={{ marginBottom: 'var(--space-sm)' }}>Guest Details</h4>
              <p><strong>Name:</strong> {selectedBooking.guestDetails?.name}</p>
              <p><strong>Phone:</strong> {selectedBooking.guestDetails?.phone}</p>
              <p><strong>Email:</strong> {selectedBooking.guestDetails?.email || 'N/A'}</p>
            </div>

            {/* Booking Info */}
            <div style={{ marginBottom: 'var(--space-lg)' }}>
              <h4 style={{ marginBottom: 'var(--space-sm)' }}>Booking Details</h4>
              <p><strong>Type:</strong> {selectedBooking.bookingType === 'group' ? 'Full Property' : 'Room'}</p>
              {selectedBooking.room && (
                <p><strong>Room:</strong> {selectedBooking.room.name} ({selectedBooking.room.roomNumber})</p>
              )}
              <p><strong>Check-in:</strong> {formatDate(selectedBooking.checkIn, 'EEEE, MMM d, yyyy')}</p>
              <p><strong>Check-out:</strong> {formatDate(selectedBooking.checkOut, 'EEEE, MMM d, yyyy')}</p>
              <p><strong>Guests:</strong> {selectedBooking.guests}</p>
              <p><strong>Meal Plan:</strong> {selectedBooking.mealPlan === 'mapai' ? 'With Meals' : 'Room Only'}</p>
              {selectedBooking.specialRequests && (
                <p><strong>Special Requests:</strong> {selectedBooking.specialRequests}</p>
              )}
            </div>

            {/* Payment Info */}
            <div style={{ marginBottom: 'var(--space-lg)' }}>
              <h4 style={{ marginBottom: 'var(--space-sm)' }}>Payment</h4>
              <p><strong>Total:</strong> {formatPrice(selectedBooking.totalAmount)}</p>
              <p><strong>Advance Paid:</strong> {formatPrice(selectedBooking.advanceAmount || 0)}</p>
              <p><strong>Balance Due:</strong> {formatPrice(selectedBooking.balanceDue || selectedBooking.totalAmount)}</p>
            </div>

            {/* Actions */}
            <div style={{ 
              display: 'flex', 
              gap: 'var(--space-sm)',
              flexWrap: 'wrap',
              paddingTop: 'var(--space-md)',
              borderTop: '1px solid var(--color-sand)'
            }}>
              {selectedBooking.bookingStatus === 'pending' && (
                <button
                  onClick={() => handleStatusUpdate(selectedBooking._id, { bookingStatus: 'confirmed' })}
                  disabled={updating}
                  className="btn btn-primary"
                >
                  Confirm Booking
                </button>
              )}
              
              {selectedBooking.bookingStatus !== 'cancelled' && (
                <button
                  onClick={() => {
                    if (confirm('Are you sure you want to cancel this booking?')) {
                      handleStatusUpdate(selectedBooking._id, { bookingStatus: 'cancelled' })
                    }
                  }}
                  disabled={updating}
                  className="btn btn-secondary"
                  style={{ borderColor: '#ef4444', color: '#ef4444' }}
                >
                  Cancel Booking
                </button>
              )}

              {selectedBooking.paymentStatus !== 'fully_paid' && (
                <button
                  onClick={() => {
                    const amount = prompt('Enter advance amount received:', selectedBooking.advanceAmount || '')
                    if (amount !== null) {
                      handleStatusUpdate(selectedBooking._id, { advanceAmount: parseFloat(amount) })
                    }
                  }}
                  disabled={updating}
                  className="btn btn-secondary"
                >
                  Record Payment
                </button>
              )}

              {selectedBooking.bookingStatus === 'confirmed' && (
                <button
                  onClick={() => handleStatusUpdate(selectedBooking._id, { bookingStatus: 'completed' })}
                  disabled={updating}
                  className="btn btn-secondary"
                >
                  Mark Completed
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}

export default AdminBookings
