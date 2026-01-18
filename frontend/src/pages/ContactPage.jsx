import React from 'react'
import Navigation from '../components/Navigation'
import Footer from '../components/Footer'

function ContactPage() {
  return (
    <>
      <Navigation />

      <section 
        className="section contact-section" 
        style={{ paddingTop: 'calc(var(--space-2xl) + 80px)' }}
      >
        <div className="container">
          <div className="section-header">
            <h1>Get in Touch</h1>
            <p>
              Questions? Want to discuss a custom arrangement? Just want to chat 
              before booking? We're here.
            </p>
          </div>

          <div className="contact-grid">
            <div className="contact-info">
              <div className="contact-item">
                <div className="contact-icon">📞</div>
                <div>
                  <h4>Phone</h4>
                  <p>
                    <a href="tel:+919876543210">+91 98765 43210</a>
                  </p>
                  <p style={{ fontSize: '0.85rem' }}>Available 9 AM - 9 PM</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">💬</div>
                <div>
                  <h4>WhatsApp</h4>
                  <p>
                    <a 
                      href="https://wa.me/919876543210" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      Chat with us
                    </a>
                  </p>
                  <p style={{ fontSize: '0.85rem' }}>Fastest response time</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">✉️</div>
                <div>
                  <h4>Email</h4>
                  <p>
                    <a href="mailto:stay@naqshresort.com">stay@naqshresort.com</a>
                  </p>
                  <p style={{ fontSize: '0.85rem' }}>For detailed inquiries</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <div>
                  <h4>Location</h4>
                  <p>Mohanchatti Road</p>
                  <p>Near Rishikesh, Uttarakhand</p>
                  <p style={{ marginTop: 'var(--space-sm)' }}>
                    <a 
                      href="https://maps.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--color-terracotta)' }}
                    >
                      Get Directions →
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d55036.80668084528!2d78.2676!3d30.0869!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39093e67cf93f111%3A0xcc78804a6f941bfe!2sRishikesh%2C%20Uttarakhand!5e0!3m2!1sen!2sin!4v1640000000000!5m2!1sen!2sin"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Naqsh Resort Location"
              ></iframe>
            </div>
          </div>

          {/* How to Reach */}
          <div style={{ marginTop: 'var(--space-2xl)' }}>
            <h2 style={{ marginBottom: 'var(--space-lg)' }}>How to Reach Us</h2>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 'var(--space-lg)'
            }}>
              <div style={{
                padding: 'var(--space-lg)',
                background: 'var(--color-cream)',
                borderRadius: 'var(--radius-md)'
              }}>
                <h4 style={{ marginBottom: 'var(--space-sm)' }}>✈️ From Delhi</h4>
                <p style={{ fontSize: '0.9rem' }}>
                  <strong>By Air:</strong> Fly to Dehradun (Jolly Grant Airport), 
                  then 45 min drive to Naqsh.
                </p>
                <p style={{ fontSize: '0.9rem', marginTop: 'var(--space-sm)' }}>
                  <strong>By Road:</strong> 6-7 hour drive via NH44. We can arrange 
                  pickup from Delhi if needed.
                </p>
              </div>

              <div style={{
                padding: 'var(--space-lg)',
                background: 'var(--color-cream)',
                borderRadius: 'var(--radius-md)'
              }}>
                <h4 style={{ marginBottom: 'var(--space-sm)' }}>🚆 From Haridwar</h4>
                <p style={{ fontSize: '0.9rem' }}>
                  <strong>By Train:</strong> Take a train to Haridwar Junction, 
                  then 30-40 min drive to the resort.
                </p>
                <p style={{ fontSize: '0.9rem', marginTop: 'var(--space-sm)' }}>
                  <strong>Pickup:</strong> We can arrange station pickup. Just let us know 
                  your train timing.
                </p>
              </div>

              <div style={{
                padding: 'var(--space-lg)',
                background: 'var(--color-cream)',
                borderRadius: 'var(--radius-md)'
              }}>
                <h4 style={{ marginBottom: 'var(--space-sm)' }}>🚗 Self Drive</h4>
                <p style={{ fontSize: '0.9rem' }}>
                  Well-connected by road. Google Maps works perfectly till the property. 
                  Parking available on-site.
                </p>
                <p style={{ fontSize: '0.9rem', marginTop: 'var(--space-sm)' }}>
                  <strong>Note:</strong> The last 2km is a scenic mountain road. 
                  Don't worry, your car will make it!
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

export default ContactPage
