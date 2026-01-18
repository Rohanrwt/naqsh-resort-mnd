import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navigation from '../components/Navigation'
import Footer from '../components/Footer'
import { getPricing } from '../utils/api'
import { formatPrice } from '../utils/dates'

function RoomsPage() {
  const [pricing, setPricing] = useState(null)

  useEffect(() => {
    const loadPricing = async () => {
      try {
        const result = await getPricing()
        setPricing(result.pricing)
      } catch (err) {
        console.error('Failed to load pricing:', err)
      }
    }
    loadPricing()
  }, [])

  const rooms = pricing ? Object.entries(pricing.rooms).map(([category, room]) => ({
    category,
    ...room
  })) : []

  return (
    <>
      <Navigation />

      <section className="section" style={{ paddingTop: 'calc(var(--space-3xl) + 60px)' }}>
        <div className="container">
          <div className="section-header">
            <h1>Our Rooms</h1>
            <p>
              No confusing tier names. Just three room types that tell you 
              exactly what you're getting. All rooms have valley views. 
              All rooms are actually comfortable.
            </p>
          </div>

          {rooms.map((room, index) => (
            <div 
              key={room.category}
              style={{
                display: 'grid',
                gridTemplateColumns: index % 2 === 0 ? '1fr 1fr' : '1fr 1fr',
                gap: 'var(--space-2xl)',
                alignItems: 'center',
                marginBottom: 'var(--space-3xl)',
                direction: index % 2 === 0 ? 'ltr' : 'rtl'
              }}
              className="fade-in"
            >
              <div 
                style={{
                  height: '400px',
                  background: 'linear-gradient(135deg, var(--color-sand) 0%, var(--color-sand-light) 100%)',
                  borderRadius: 'var(--radius-lg)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '4rem',
                  direction: 'ltr'
                }}
              >
                {room.category === 'deluxe_garden' && '🌿'}
                {room.category === 'family_group' && '👨‍👩‍👧‍👦'}
                {room.category === 'premium_valley' && '🏔️'}
              </div>

              <div style={{ direction: 'ltr' }}>
                <span style={{
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--color-terracotta)'
                }}>
                  {room.type} Room • Up to {room.capacity} guests
                </span>
                
                <h2 style={{ margin: 'var(--space-sm) 0' }}>{room.name}</h2>
                
                <p style={{ 
                  fontFamily: 'var(--font-display)', 
                  fontStyle: 'italic',
                  fontSize: '1.125rem',
                  marginBottom: 'var(--space-md)'
                }}>
                  "{room.description}"
                </p>

                <div style={{ 
                  display: 'flex', 
                  flexWrap: 'wrap', 
                  gap: 'var(--space-xs)',
                  marginBottom: 'var(--space-lg)'
                }}>
                  {room.amenities.map((amenity, i) => (
                    <span 
                      key={i}
                      style={{
                        padding: '0.5rem 1rem',
                        background: 'var(--color-sand-light)',
                        fontSize: '0.85rem',
                        borderRadius: 'var(--radius-sm)'
                      }}
                    >
                      {amenity}
                    </span>
                  ))}
                </div>

                {/* Pricing Table */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 'var(--space-md)',
                  marginBottom: 'var(--space-lg)'
                }}>
                  <div style={{
                    padding: 'var(--space-md)',
                    background: 'var(--color-cream)',
                    borderRadius: 'var(--radius-md)'
                  }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-earth-light)', marginBottom: '4px' }}>
                      WEEKDAY
                    </div>
                    <div>
                      <span style={{ 
                        fontFamily: 'var(--font-display)', 
                        fontSize: '1.5rem',
                        fontWeight: '600'
                      }}>
                        {formatPrice(room.weekday.roomOnly)}
                      </span>
                      <span style={{ fontSize: '0.875rem', color: 'var(--color-earth-light)' }}> room only</span>
                    </div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--color-earth-light)', marginTop: '4px' }}>
                      {formatPrice(room.weekday.mapai)} with meals
                    </div>
                  </div>
                  <div style={{
                    padding: 'var(--space-md)',
                    background: 'var(--color-sand-light)',
                    borderRadius: 'var(--radius-md)'
                  }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-earth-light)', marginBottom: '4px' }}>
                      WEEKEND (Fri-Sat)
                    </div>
                    <div>
                      <span style={{ 
                        fontFamily: 'var(--font-display)', 
                        fontSize: '1.5rem',
                        fontWeight: '600'
                      }}>
                        {formatPrice(room.weekend.roomOnly)}
                      </span>
                      <span style={{ fontSize: '0.875rem', color: 'var(--color-earth-light)' }}> room only</span>
                    </div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--color-earth-light)', marginTop: '4px' }}>
                      {formatPrice(room.weekend.mapai)} with meals
                    </div>
                  </div>
                </div>

                <Link to="/book" className="btn btn-primary">
                  Book This Room
                </Link>
              </div>
            </div>
          ))}

          {/* Meal Plan Explanation */}
          <div style={{
            background: 'var(--color-cream)',
            padding: 'var(--space-xl)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--space-xl)'
          }}>
            <h3 style={{ marginBottom: 'var(--space-md)' }}>About Meal Plans</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-xl)' }}>
              <div>
                <h4 style={{ fontSize: '1rem', marginBottom: 'var(--space-sm)' }}>Room Only</h4>
                <p style={{ fontSize: '0.9rem' }}>
                  Just the room. Explore local dhabas, order in, or cook something simple in 
                  our common kitchen. Freedom to eat what you want, when you want.
                </p>
              </div>
              <div>
                <h4 style={{ fontSize: '1rem', marginBottom: 'var(--space-sm)' }}>MAPAI (Meals Included)</h4>
                <p style={{ fontSize: '0.9rem' }}>
                  Breakfast and dinner included. Home-style cooking, not hotel buffet. 
                  Fresh, local ingredients. Vegetarian and non-vegetarian options available.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default RoomsPage
