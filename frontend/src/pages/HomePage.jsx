import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navigation from '../components/Navigation'
import Footer from '../components/Footer'
import RoomCard from '../components/RoomCard'
import { getPricing } from '../utils/api'
import { formatPrice } from '../utils/dates'

function HomePage() {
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
    ...room,
    pricing: {
      weekday: room.weekday
    }
  })) : []

  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content slide-up">
            <div className="hero-tagline">
              <span>Mohanchatti, Near Rishikesh</span>
            </div>
            
            <h1>
              Where Valley Silence<br />
              Meets You
            </h1>
            
            <p className="hero-description">
              12 rooms. No pretense. Just mountain air, valley views, and the kind of 
              quiet that makes you forget the city exists. A boutique retreat for those 
              who'd rather hear birdsong than elevator music.
            </p>

            <div className="hero-ctas">
              <Link to="/book" className="btn btn-primary btn-large">
                Check Availability
              </Link>
              <Link to="/group-booking" className="btn btn-secondary btn-large">
                Book Entire Property
              </Link>
            </div>

            <div className="hero-stats">
              <div className="hero-stat">
                <div className="hero-stat-value">12</div>
                <div className="hero-stat-label">Rooms</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value">4.8</div>
                <div className="hero-stat-label">Google Rating</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value">30</div>
                <div className="hero-stat-label">Max Group Size</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="section" style={{ background: 'var(--color-ivory)' }}>
        <div className="container">
          <div className="section-header">
            <h2>Not Another Generic Resort</h2>
            <p>
              Naqsh isn't about marble lobbies or buffet breakfasts. It's about 
              waking up to mist-covered valleys, chai on your private balcony, 
              and conversations that go past midnight around a real bonfire.
            </p>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
            gap: 'var(--space-lg)',
            marginTop: 'var(--space-xl)'
          }}>
            <div style={{ textAlign: 'center', padding: 'var(--space-lg)' }}>
              <div style={{ fontSize: '3rem', marginBottom: 'var(--space-md)' }}>🌄</div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: 'var(--space-sm)' }}>Valley Views</h3>
              <p style={{ fontSize: '0.9rem' }}>
                Every room opens to the valley. No "garden view" disappointments here.
              </p>
            </div>
            <div style={{ textAlign: 'center', padding: 'var(--space-lg)' }}>
              <div style={{ fontSize: '3rem', marginBottom: 'var(--space-md)' }}>🔥</div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: 'var(--space-sm)' }}>Real Bonfires</h3>
              <p style={{ fontSize: '0.9rem' }}>
                Not a fire pit in a parking lot. Actual bonfire nights under actual stars.
              </p>
            </div>
            <div style={{ textAlign: 'center', padding: 'var(--space-lg)' }}>
              <div style={{ fontSize: '3rem', marginBottom: 'var(--space-md)' }}>🍳</div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: 'var(--space-sm)' }}>Home Cooking</h3>
              <p style={{ fontSize: '0.9rem' }}>
                No hotel-style buffet. Fresh, local, cooked like someone actually cares.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Rooms Section */}
      <section className="section rooms-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Rooms</h2>
            <p>
              Three room types. All with valley views. Pick based on how 
              much space you need, not which one has the fancier name.
            </p>
          </div>

          <div className="rooms-grid stagger">
            {rooms.map((room) => (
              <RoomCard key={room.category} room={room} />
            ))}
          </div>
        </div>
      </section>

      {/* Group Booking Section */}
      <section className="section group-section">
        <div className="container">
          <div className="group-content">
            <div>
              <h2>Book the Entire Property</h2>
              <p style={{ marginBottom: 'var(--space-md)', maxWidth: '480px' }}>
                Perfect for weddings, corporate retreats, friend reunions, or when 
                you just want the whole place to yourself. All 12 rooms, all common 
                areas, no strangers.
              </p>
              
              <div className="group-price-tag">
                <span className="price">{pricing ? formatPrice(pricing.groupTrip.pricePerNight) : '₹60,000'}</span>
                <span className="per-night"> / night</span>
              </div>

              <Link 
                to="/group-booking" 
                className="btn btn-secondary mt-lg"
                style={{ borderColor: 'var(--color-sand)', color: 'var(--color-ivory)' }}
              >
                Learn More
              </Link>
            </div>

            <div>
              <ul className="group-inclusions">
                {pricing?.groupTrip.inclusions.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2>What Guests Say</h2>
            <p>Real reviews from real guests. No fake five-stars here.</p>
          </div>

          <div className="testimonials-grid stagger">
            <div className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-text">
                "Finally, a place that doesn't try too hard. The valley view from our 
                room was unreal, and the bonfire night was the highlight of our trip."
              </p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">AK</div>
                <div>
                  <div className="testimonial-name">Ankit K.</div>
                  <div className="testimonial-source">Google Review</div>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-text">
                "Booked the whole place for our team offsite. Best decision. 
                No distractions, just us, the mountains, and some great food."
              </p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">PS</div>
                <div>
                  <div className="testimonial-name">Priya S.</div>
                  <div className="testimonial-source">Google Review</div>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-text">
                "The kind of place where you actually relax instead of 
                taking photos for Instagram. Though the views are definitely 
                Instagram-worthy."
              </p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">RJ</div>
                <div>
                  <div className="testimonial-name">Rahul J.</div>
                  <div className="testimonial-source">Google Review</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section" style={{ background: 'var(--color-cream)' }}>
        <div className="container text-center">
          <h2>Ready to Escape?</h2>
          <p style={{ maxWidth: '500px', margin: '0 auto var(--space-lg)' }}>
            Check availability for your dates. No commitment, no spam. 
            Just see what's open.
          </p>
          <Link to="/book" className="btn btn-primary btn-large">
            Check Availability
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default HomePage
