import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getBooking } from '../utils/api'
import { formatDate, formatPrice, getNights } from '../utils/dates'

function ConfirmationPage() {
  const { bookingId } = useParams()
  const [booking, setBooking] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadBooking = async () => {
      try {
        const result = await getBooking(bookingId)
        setBooking(result.booking)
      } catch (err) {
        setError('Booking not found')
      } finally {
        setLoading(false)
      }
    }

    if (bookingId) {
      loadBooking()
    }
  }, [bookingId])

  if (loading) {
    return (
      <div className="confirmation-page">
        <div className="loading">
          <div className="spinner"></div>
        </div>
      </div>
    )
  }

  if (error || !booking) {
    return (
      <div className="confirmation-page">
        <div className="confirmation-card">
          <div className="confirmation-icon" style={{ background: 'var(--color-terracotta)' }}>
            ✕
          </div>
          <h1>Booking Not Found</h1>
          <p>We couldn't find a booking with that ID.</p>
          <Link to="/book" className="btn btn-primary mt-lg">
            Make a New Booking
          </Link>
        </div>
      </div>
    )
  }

  const nights = getNights(booking.checkIn, booking.checkOut)

  return (
    <div className="confirmation-page">
      <div className="confirmation-card">
        <div className="confirmation-icon">
          ✓
        </div>
        
        <h1>Booking Confirmed!</h1>
        <p>Thank you, {booking.guestDetails.name}. Your booking request has been received.</p>
        
        <div className="booking-id">
          {booking.bookingId}
        </div>
        <p style={{ fontSize: '0.85rem', color: 'var(--color-earth-light)' }}>
          Save this booking ID for reference
        </p>

        <div className="confirmation-details">
          <h4>Booking Details</h4>
          
          <div className="summary-row">
            <span className="label">Type</span>
            <span className="value">
              {booking.bookingType === 'group' ? 'Full Property Buyout' : 'Room Booking'}
            </span>
          </div>
          
          {booking.room && (
            <div className="summary-row">
              <span className="label">Room</span>
              <span className="value">{booking.room.name}</span>
            </div>
          )}
          
          <div className="summary-row">
            <span className="label">Check-in</span>
            <span className="value">{formatDate(booking.checkIn, 'EEEE, MMM d, yyyy')}</span>
          </div>
          
          <div className="summary-row">
            <span className="label">Check-out</span>
            <span className="value">{formatDate(booking.checkOut, 'EEEE, MMM d, yyyy')}</span>
          </div>
          
          <div className="summary-row">
            <span className="label">Duration</span>
            <span className="value">{nights} {nights === 1 ? 'night' : 'nights'}</span>
          </div>
          
          <div className="summary-row">
            <span className="label">Guests</span>
            <span className="value">{booking.guests}</span>
          </div>
          
          {booking.mealPlan && (
            <div className="summary-row">
              <span className="label">Meal Plan</span>
              <span className="value">
                {booking.mealPlan === 'mapai' ? 'Breakfast + Dinner' : 'Room Only'}
              </span>
            </div>
          )}
          
          <div className="summary-row total">
            <span className="label">Total Amount</span>
            <span className="value">{formatPrice(booking.totalAmount)}</span>
          </div>
        </div>

        <div style={{ 
          background: 'var(--color-sand-light)', 
          padding: 'var(--space-md)',
          borderRadius: 'var(--radius-md)',
          marginBottom: 'var(--space-lg)',
          textAlign: 'left'
        }}>
          <h4 style={{ marginBottom: 'var(--space-sm)', fontSize: '1rem' }}>What's Next?</h4>
          <ol style={{ 
            paddingLeft: 'var(--space-md)', 
            fontSize: '0.9rem',
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--space-xs)'
          }}>
            <li>We'll confirm your booking within 2 hours</li>
            <li>You'll receive payment details via WhatsApp/Phone</li>
            <li>Pay the advance to lock your dates</li>
            <li>Get check-in details closer to your arrival</li>
          </ol>
        </div>

        <div style={{ 
          display: 'flex', 
          gap: 'var(--space-sm)', 
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <a 
            href={`https://wa.me/919876543210?text=Hi! I just made a booking (${booking.bookingId}). Confirming my reservation.`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            WhatsApp Us
          </a>
          <Link to="/" className="btn btn-secondary">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ConfirmationPage
