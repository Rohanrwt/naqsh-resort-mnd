import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>NAQSH RESORT</h3>
            <p>
              A boutique retreat nestled in Mohanchatti, just outside Rishikesh. 
              Where valley silence meets authentic mountain hospitality.
            </p>
          </div>

          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/rooms">Our Rooms</Link></li>
              <li><Link to="/group-booking">Group Trips</Link></li>
              <li><Link to="/book">Book Now</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Contact</h4>
            <ul>
              <li>
                <a href="tel:+919876543210">+91 98765 43210</a>
              </li>
              <li>
                <a href="mailto:stay@naqshresort.com">stay@naqshresort.com</a>
              </li>
              <li>
                <a 
                  href="https://wa.me/919876543210" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Location</h4>
            <ul>
              <li>Mohanchatti Road</li>
              <li>Near Rishikesh</li>
              <li>Uttarakhand, India</li>
              <li>
                <a 
                  href="https://maps.google.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  Get Directions →
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} Naqsh Resort. All rights reserved.</p>
          <p>
            <Link to="/admin">Admin</Link>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
