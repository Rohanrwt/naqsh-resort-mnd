import React from 'react'
import { Link } from 'react-router-dom'
import { formatPrice } from '../utils/dates'

const ROOM_IMAGES = {
  deluxe_garden: '🌿',
  family_group: '👨‍👩‍👧‍👦',
  premium_valley: '🏔️'
}

function RoomCard({ room, showBookButton = true }) {
  const {
    category,
    name,
    type,
    capacity,
    description,
    amenities,
    pricing
  } = room

  const weekdayPrice = pricing?.roomOnly?.totalPrice || pricing?.weekday?.roomOnly || 0
  const availableCount = room.availableCount

  return (
    <div className="room-card">
      <div className="room-image">
        <span className="room-image-placeholder">
          {ROOM_IMAGES[category] || '🏨'}
        </span>
        {availableCount && availableCount <= 2 && (
          <span className="room-badge">
            Only {availableCount} left
          </span>
        )}
      </div>

      <div className="room-content">
        <span className="room-type">{type} Room</span>
        <h3 className="room-name">{name}</h3>
        <p className="room-description">{description}</p>

        <div className="room-amenities">
          {amenities?.slice(0, 4).map((amenity, index) => (
            <span key={index} className="room-amenity">
              {amenity}
            </span>
          ))}
        </div>

        <div className="room-pricing">
          <div className="room-price">
            {formatPrice(weekdayPrice)}
            <span> / night</span>
          </div>
          {showBookButton && (
            <Link to="/book" className="btn btn-primary">
              Book Now
            </Link>
          )}
        </div>

        <p className="room-capacity mt-sm" style={{ fontSize: '0.8rem', color: 'var(--color-earth-light)' }}>
          👤 Max {capacity} guests
        </p>
      </div>
    </div>
  )
}

export default RoomCard
