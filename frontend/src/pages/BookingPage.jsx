import React from 'react'
import Navigation from '../components/Navigation'
import Footer from '../components/Footer'
import BookingForm from '../components/BookingForm'

function BookingPage() {
  return (
    <>
      <Navigation />

      <section 
        className="section booking-section" 
        style={{ paddingTop: 'calc(var(--space-2xl) + 80px)' }}
      >
        <div className="container">
          <div className="section-header">
            <h1>Check Availability</h1>
            <p>
              Select your dates and see what's available. No commitment until you confirm.
            </p>
          </div>

          <BookingForm />
        </div>
      </section>

      <Footer />
    </>
  )
}

export default BookingPage
