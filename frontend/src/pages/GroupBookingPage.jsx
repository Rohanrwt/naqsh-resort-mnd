import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navigation from '../components/Navigation'
import Footer from '../components/Footer'
import { getPricing } from '../utils/api'
import { formatPrice } from '../utils/dates'

function GroupBookingPage() {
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

  const groupTrip = pricing?.groupTrip

  return (
    <>
      <Navigation />

      {/* Hero */}
      <section 
        className="hero" 
        style={{ 
          minHeight: '70vh',
          background: 'var(--color-earth)'
        }}
      >
        <div className="container">
          <div className="hero-content" style={{ maxWidth: '800px' }}>
            <div className="hero-tagline" style={{ color: 'var(--color-gold)' }}>
              <span>Full Property Buyout</span>
            </div>
            
            <h1 style={{ color: 'var(--color-ivory)' }}>
              The Entire Resort.<br />
              Just Your Group.
            </h1>
            
            <p className="hero-description" style={{ color: 'var(--color-sand)' }}>
              12 rooms. 30 guests max. No strangers at breakfast. No sharing the 
              bonfire with random tourists. No fighting for the best valley-view spot. 
              Just you, your people, and the mountains.
            </p>

            <div style={{ 
              display: 'inline-block',
              padding: 'var(--space-md) var(--space-lg)',
              background: 'var(--color-terracotta)',
              borderRadius: 'var(--radius-md)',
              marginBottom: 'var(--space-lg)'
            }}>
              <span style={{ 
                fontFamily: 'var(--font-display)',
                fontSize: '2.5rem',
                fontWeight: '600',
                color: 'var(--color-ivory)'
              }}>
                {groupTrip ? formatPrice(groupTrip.pricePerNight) : '₹60,000'}
              </span>
              <span style={{ color: 'var(--color-ivory)', opacity: 0.9 }}> / night</span>
            </div>

            <div>
              <Link to="/book?type=group" className="btn btn-primary btn-large">
                Check Group Availability
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Everything That's Included</h2>
            <p>One flat rate. No hidden charges. No "premium add-ons".</p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 'var(--space-lg)',
            marginTop: 'var(--space-xl)'
          }}>
            {groupTrip?.inclusions.map((item, i) => (
              <div 
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 'var(--space-md)',
                  padding: 'var(--space-lg)',
                  background: 'var(--color-cream)',
                  borderRadius: 'var(--radius-md)'
                }}
              >
                <div style={{
                  width: '40px',
                  height: '40px',
                  background: 'var(--color-forest)',
                  borderRadius: 'var(--radius-full)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-gold)',
                  flexShrink: 0
                }}>
                  ✓
                </div>
                <div>
                  <p style={{ fontWeight: '500', color: 'var(--color-earth)' }}>{item}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Perfect For */}
      <section className="section" style={{ background: 'var(--color-cream)' }}>
        <div className="container">
          <div className="section-header">
            <h2>Perfect For</h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: 'var(--space-lg)'
          }}>
            <div style={{ textAlign: 'center', padding: 'var(--space-lg)' }}>
              <div style={{ fontSize: '3rem', marginBottom: 'var(--space-md)' }}>👨‍👩‍👧‍👦</div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: 'var(--space-sm)' }}>Family Reunions</h3>
              <p style={{ fontSize: '0.9rem' }}>
                When the whole extended family wants to be together, 
                without hotel hallways between you.
              </p>
            </div>
            <div style={{ textAlign: 'center', padding: 'var(--space-lg)' }}>
              <div style={{ fontSize: '3rem', marginBottom: 'var(--space-md)' }}>💼</div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: 'var(--space-sm)' }}>Corporate Retreats</h3>
              <p style={{ fontSize: '0.9rem' }}>
                Strategy sessions by day, bonfire team-building by night. 
                Better than another conference room.
              </p>
            </div>
            <div style={{ textAlign: 'center', padding: 'var(--space-lg)' }}>
              <div style={{ fontSize: '3rem', marginBottom: 'var(--space-md)' }}>🎉</div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: 'var(--space-sm)' }}>Friend Getaways</h3>
              <p style={{ fontSize: '0.9rem' }}>
                Bachelor/bachelorette trips, birthday celebrations, 
                or just "we haven't all been together in years."
              </p>
            </div>
            <div style={{ textAlign: 'center', padding: 'var(--space-lg)' }}>
              <div style={{ fontSize: '3rem', marginBottom: 'var(--space-md)' }}>💒</div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: 'var(--space-sm)' }}>Intimate Weddings</h3>
              <p style={{ fontSize: '0.9rem' }}>
                An intimate destination wedding with just your closest people. 
                No 500-guest chaos required.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Room Breakdown */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>What You Get</h2>
            <p>All 12 rooms. All common areas. All yours.</p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 'var(--space-md)',
            marginTop: 'var(--space-xl)'
          }}>
            <div style={{
              padding: 'var(--space-lg)',
              background: 'var(--color-ivory)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-sand)',
              textAlign: 'center'
            }}>
              <div style={{ 
                fontFamily: 'var(--font-display)',
                fontSize: '3rem',
                fontWeight: '600',
                color: 'var(--color-earth)'
              }}>4</div>
              <div style={{ fontWeight: '500' }}>Deluxe Garden Rooms</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-earth-light)' }}>
                Double occupancy
              </div>
            </div>
            <div style={{
              padding: 'var(--space-lg)',
              background: 'var(--color-ivory)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-sand)',
              textAlign: 'center'
            }}>
              <div style={{ 
                fontFamily: 'var(--font-display)',
                fontSize: '3rem',
                fontWeight: '600',
                color: 'var(--color-earth)'
              }}>4</div>
              <div style={{ fontWeight: '500' }}>Family Rooms</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-earth-light)' }}>
                Quad occupancy
              </div>
            </div>
            <div style={{
              padding: 'var(--space-lg)',
              background: 'var(--color-ivory)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-sand)',
              textAlign: 'center'
            }}>
              <div style={{ 
                fontFamily: 'var(--font-display)',
                fontSize: '3rem',
                fontWeight: '600',
                color: 'var(--color-earth)'
              }}>4</div>
              <div style={{ fontWeight: '500' }}>Premium Valley Rooms</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-earth-light)' }}>
                Double occupancy
              </div>
            </div>
          </div>

          <div style={{
            marginTop: 'var(--space-xl)',
            padding: 'var(--space-lg)',
            background: 'var(--color-sand-light)',
            borderRadius: 'var(--radius-md)',
            textAlign: 'center'
          }}>
            <p style={{ fontWeight: '500', marginBottom: 'var(--space-sm)' }}>
              Total Capacity: Up to 30 guests
            </p>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-earth-light)' }}>
              Room allocation is flexible. Mix and match based on your group composition.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" style={{ background: 'var(--color-cream)' }}>
        <div className="container">
          <div className="section-header">
            <h2>Common Questions</h2>
          </div>

          <div style={{ maxWidth: '700px', margin: '0 auto' }}>
            {[
              {
                q: 'Is food included in the group rate?',
                a: 'The flat rate covers accommodation only. We can arrange meals separately based on your preferences and dietary requirements. This gives you flexibility - bring your own caterer, let us cook, or mix it up.'
              },
              {
                q: 'Can we bring our own alcohol?',
                a: 'Yes. We don\'t have a bar, but you\'re welcome to bring your own. We\'ll provide the glasses and the bonfire.'
              },
              {
                q: 'What about music and noise?',
                a: 'We\'re in a residential area, so we ask that loud music stops by 10 PM. The bonfire and conversations can go on much longer, just without the speakers.'
              },
              {
                q: 'How does payment work?',
                a: 'We ask for a 30% advance to confirm your booking. The rest can be paid at check-in. No complicated payment plans.'
              },
              {
                q: 'What if our group is smaller than 30?',
                a: 'The price is the same regardless of group size. You\'re paying for exclusive use of the property, not per person.'
              }
            ].map((faq, i) => (
              <div 
                key={i}
                style={{
                  padding: 'var(--space-lg) 0',
                  borderBottom: i < 4 ? '1px solid var(--color-sand)' : 'none'
                }}
              >
                <h4 style={{ marginBottom: 'var(--space-sm)' }}>{faq.q}</h4>
                <p style={{ fontSize: '0.95rem' }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: 'var(--color-forest)', color: 'var(--color-ivory)' }}>
        <div className="container text-center">
          <h2 style={{ color: 'var(--color-ivory)' }}>Ready to Book?</h2>
          <p style={{ 
            maxWidth: '500px', 
            margin: '0 auto var(--space-lg)',
            color: 'var(--color-sand-light)'
          }}>
            Check if your dates are available. Group bookings fill up fast, 
            especially during peak season.
          </p>
          <Link to="/book?type=group" className="btn btn-accent btn-large">
            Check Group Availability
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default GroupBookingPage
