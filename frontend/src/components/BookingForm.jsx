import React, { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { checkAvailability, createBooking } from '../utils/api'
import { 
  formatPrice, 
  formatDateRange, 
  getNights, 
  getTodayString, 
  getMinCheckoutDate 
} from '../utils/dates'

function BookingForm() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  
  // Form state
  const [bookingType, setBookingType] = useState(searchParams.get('type') || 'room')
  const [checkIn, setCheckIn] = useState(searchParams.get('checkIn') || '')
  const [checkOut, setCheckOut] = useState(searchParams.get('checkOut') || '')
  const [guests, setGuests] = useState(searchParams.get('guests') || 2)
  
  // Availability state
  const [availability, setAvailability] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  
  // Selection state
  const [selectedRoom, setSelectedRoom] = useState(null)
  const [selectedMealPlan, setSelectedMealPlan] = useState('roomOnly')
  
  // Guest details
  const [guestDetails, setGuestDetails] = useState({
    name: '',
    phone: '',
    email: ''
  })
  const [specialRequests, setSpecialRequests] = useState('')
  
  // Submission state
  const [submitting, setSubmitting] = useState(false)

  // Check availability when dates change
  const handleCheckAvailability = async () => {
    if (!checkIn || !checkOut) {
      setError('Please select check-in and check-out dates')
      return
    }

    setLoading(true)
    setError('')
    setAvailability(null)
    setSelectedRoom(null)

    try {
      const result = await checkAvailability(checkIn, checkOut, bookingType)
      setAvailability(result)
      
      if (!result.available && result.message) {
        setError(result.message)
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to check availability')
    } finally {
      setLoading(false)
    }
  }

  // Handle room selection
  const handleRoomSelect = (room) => {
    setSelectedRoom(room)
    setSelectedMealPlan('roomOnly')
  }

  // Calculate total price
  const calculateTotal = () => {
    if (bookingType === 'group' && availability?.pricing) {
      return availability.pricing.totalPrice
    }
    
    if (selectedRoom && selectedMealPlan) {
      const pricing = selectedRoom.pricing[selectedMealPlan]
      return pricing?.totalPrice || 0
    }
    
    return 0
  }

  // Handle booking submission
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!guestDetails.name || !guestDetails.phone) {
      setError('Please provide guest name and phone number')
      return
    }

    setSubmitting(true)
    setError('')

    try {
      const bookingData = {
        bookingType,
        checkIn,
        checkOut,
        guests: parseInt(guests),
        guestDetails,
        specialRequests,
        mealPlan: selectedMealPlan
      }

      if (bookingType === 'room' && selectedRoom) {
        bookingData.roomId = selectedRoom.rooms[0].roomId
      }

      const result = await createBooking(bookingData)
      
      if (result.success) {
        navigate(`/confirmation/${result.booking.bookingId}`)
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create booking')
    } finally {
      setSubmitting(false)
    }
  }

  const nights = checkIn && checkOut ? getNights(checkIn, checkOut) : 0
  const totalPrice = calculateTotal()

  return (
    <div className="booking-form">
      {/* Booking Type Toggle */}
      <div className="booking-type-toggle">
        <button
          type="button"
          className={`booking-type-btn ${bookingType === 'room' ? 'active' : ''}`}
          onClick={() => {
            setBookingType('room')
            setAvailability(null)
          }}
        >
          <h4>Individual Room</h4>
          <p>Book rooms for your stay</p>
        </button>
        <button
          type="button"
          className={`booking-type-btn ${bookingType === 'group' ? 'active' : ''}`}
          onClick={() => {
            setBookingType('group')
            setAvailability(null)
          }}
        >
          <h4>Entire Property</h4>
          <p>Book all 12 rooms for your group</p>
        </button>
      </div>

      {/* Date Selection */}
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="checkIn">Check-in Date</label>
          <input
            type="date"
            id="checkIn"
            value={checkIn}
            min={getTodayString()}
            onChange={(e) => {
              setCheckIn(e.target.value)
              setAvailability(null)
              if (checkOut && e.target.value >= checkOut) {
                setCheckOut('')
              }
            }}
          />
        </div>
        <div className="form-group">
          <label htmlFor="checkOut">Check-out Date</label>
          <input
            type="date"
            id="checkOut"
            value={checkOut}
            min={getMinCheckoutDate(checkIn)}
            onChange={(e) => {
              setCheckOut(e.target.value)
              setAvailability(null)
            }}
          />
        </div>
        <div className="form-group">
          <label htmlFor="guests">Guests</label>
          <select
            id="guests"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
          >
            {[...Array(bookingType === 'group' ? 30 : 6)].map((_, i) => (
              <option key={i + 1} value={i + 1}>
                {i + 1} {i === 0 ? 'Guest' : 'Guests'}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="button"
        className="btn btn-primary btn-large"
        style={{ width: '100%' }}
        onClick={handleCheckAvailability}
        disabled={loading || !checkIn || !checkOut}
      >
        {loading ? 'Checking...' : 'Check Availability'}
      </button>

      {error && (
        <div className="scarcity-alert" style={{ marginTop: 'var(--space-md)', background: '#fee2e2', borderColor: '#ef4444' }}>
          {error}
        </div>
      )}

      {/* Availability Results */}
      {availability && availability.available && (
        <div className="availability-results">
          <div className="availability-header">
            <div>
              <div className="availability-dates">
                {formatDateRange(checkIn, checkOut)}
              </div>
              <div className="availability-nights">
                {nights} {nights === 1 ? 'night' : 'nights'}
              </div>
            </div>
            {availability.isWeekendBooking && (
              <span className="room-badge">Weekend Rates</span>
            )}
          </div>

          {/* Scarcity Message */}
          {availability.scarcityMessage && (
            <div className="scarcity-alert">
              {availability.scarcityMessage}
            </div>
          )}

          {/* Room Selection (for room bookings) */}
          {bookingType === 'room' && availability.roomsByCategory && (
            <div className="available-rooms">
              {availability.roomsByCategory.map((room) => (
                <div
                  key={room.category}
                  className={`available-room-card ${selectedRoom?.category === room.category ? 'selected' : ''}`}
                  onClick={() => handleRoomSelect(room)}
                >
                  <div className="room-info">
                    <h4>{room.name}</h4>
                    <p>{room.description}</p>
                    <span className="room-capacity">
                      👤 Up to {room.capacity} guests • {room.availableCount} available
                    </span>
                  </div>
                  <div className="room-pricing-options">
                    <div
                      className={`price-option ${selectedRoom?.category === room.category && selectedMealPlan === 'roomOnly' ? 'selected' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation()
                        handleRoomSelect(room)
                        setSelectedMealPlan('roomOnly')
                      }}
                    >
                      <div className="meal-plan">Room Only</div>
                      <div className="price">{formatPrice(room.pricing.roomOnly.totalPrice)}</div>
                    </div>
                    <div
                      className={`price-option ${selectedRoom?.category === room.category && selectedMealPlan === 'mapai' ? 'selected' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation()
                        handleRoomSelect(room)
                        setSelectedMealPlan('mapai')
                      }}
                    >
                      <div className="meal-plan">With Meals</div>
                      <div className="price">{formatPrice(room.pricing.mapai.totalPrice)}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Group Booking Info */}
          {bookingType === 'group' && availability.pricing && (
            <div className="available-room-card selected">
              <div className="room-info">
                <h4>Full Property Buyout</h4>
                <p>All 12 rooms exclusively yours. Perfect for weddings, corporate retreats, or large gatherings.</p>
                <div className="mt-md">
                  <strong>Inclusions:</strong>
                  <ul style={{ marginTop: 'var(--space-sm)', paddingLeft: 'var(--space-md)' }}>
                    {availability.inclusions?.map((item, i) => (
                      <li key={i} style={{ marginBottom: '4px', fontSize: '0.9rem' }}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="room-pricing-options">
                <div className="price-option selected">
                  <div className="meal-plan">{nights} nights</div>
                  <div className="price">{formatPrice(availability.pricing.totalPrice)}</div>
                </div>
              </div>
            </div>
          )}

          {/* Guest Details Form */}
          {((bookingType === 'room' && selectedRoom) || bookingType === 'group') && (
            <form onSubmit={handleSubmit} className="guest-details-form">
              <h3>Guest Details</h3>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="guestName">Full Name *</label>
                  <input
                    type="text"
                    id="guestName"
                    value={guestDetails.name}
                    onChange={(e) => setGuestDetails({ ...guestDetails, name: e.target.value })}
                    required
                    placeholder="Enter your full name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="guestPhone">Phone Number *</label>
                  <input
                    type="tel"
                    id="guestPhone"
                    value={guestDetails.phone}
                    onChange={(e) => setGuestDetails({ ...guestDetails, phone: e.target.value })}
                    required
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="guestEmail">Email (optional)</label>
                  <input
                    type="email"
                    id="guestEmail"
                    value={guestDetails.email}
                    onChange={(e) => setGuestDetails({ ...guestDetails, email: e.target.value })}
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="specialRequests">Special Requests (optional)</label>
                <input
                  type="text"
                  id="specialRequests"
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Early check-in, dietary requirements, etc."
                />
              </div>

              {/* Booking Summary */}
              <div className="booking-summary">
                <h4>Booking Summary</h4>
                <div className="summary-row">
                  <span className="label">
                    {bookingType === 'group' ? 'Full Property' : selectedRoom?.name}
                  </span>
                  <span className="value">{nights} {nights === 1 ? 'night' : 'nights'}</span>
                </div>
                {bookingType === 'room' && (
                  <div className="summary-row">
                    <span className="label">Meal Plan</span>
                    <span className="value">
                      {selectedMealPlan === 'mapai' ? 'Breakfast + Dinner' : 'Room Only'}
                    </span>
                  </div>
                )}
                <div className="summary-row">
                  <span className="label">Guests</span>
                  <span className="value">{guests}</span>
                </div>
                <div className="summary-row total">
                  <span className="label">Total Amount</span>
                  <span className="value">{formatPrice(totalPrice)}</span>
                </div>
              </div>

              {/* Risk Reversal */}
              <div style={{ 
                marginTop: 'var(--space-md)', 
                padding: 'var(--space-sm)', 
                background: 'var(--color-sand-light)', 
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.85rem',
                color: 'var(--color-earth-light)'
              }}>
                ✓ Free date change (subject to availability) • Pay advance, balance at check-in
              </div>

              <button
                type="submit"
                className="btn btn-accent btn-large mt-lg"
                style={{ width: '100%' }}
                disabled={submitting}
              >
                {submitting ? 'Processing...' : 'Confirm Booking'}
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  )
}

export default BookingForm
