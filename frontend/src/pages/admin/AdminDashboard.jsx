import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import AdminLayout from '../../components/AdminLayout'
import { getDashboardStats } from '../../utils/api'
import { formatPrice, formatDate } from '../../utils/dates'

function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [upcomingBookings, setUpcomingBookings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadStats = async () => {
      try {
        const result = await getDashboardStats()
        setStats(result.stats)
        setUpcomingBookings(result.upcomingBookings || [])
      } catch (err) {
        console.error('Failed to load stats:', err)
      } finally {
        setLoading(false)
      }
    }

    loadStats()
  }, [])

  return (
    <AdminLayout>
      <div className="admin-header">
        <h1>Dashboard</h1>
        <Link to="/admin/bookings" className="btn btn-primary">
          View All Bookings
        </Link>
      </div>

      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
        </div>
      ) : (
        <>
          {/* Stats Grid */}
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Today's Check-ins</h3>
              <div className="stat-value">{stats?.todayCheckIns || 0}</div>
            </div>
            <div className="stat-card">
              <h3>Today's Check-outs</h3>
              <div className="stat-value">{stats?.todayCheckOuts || 0}</div>
            </div>
            <div className="stat-card">
              <h3>Current Occupancy</h3>
              <div className="stat-value">
                {stats?.currentOccupancy || 0}/{stats?.totalRooms || 12}
              </div>
            </div>
            <div className="stat-card highlight">
              <h3>Pending Confirmations</h3>
              <div className="stat-value">{stats?.pendingBookings || 0}</div>
            </div>
          </div>

          {/* Revenue Stats */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr', 
            gap: 'var(--space-md)',
            marginBottom: 'var(--space-xl)'
          }}>
            <div className="stat-card">
              <h3>Monthly Revenue (Booked)</h3>
              <div className="stat-value">{formatPrice(stats?.monthlyRevenue || 0)}</div>
            </div>
            <div className="stat-card">
              <h3>Monthly Collected</h3>
              <div className="stat-value">{formatPrice(stats?.monthlyCollected || 0)}</div>
            </div>
          </div>

          {/* Upcoming Bookings */}
          <div>
            <h2 style={{ marginBottom: 'var(--space-md)' }}>Upcoming Check-ins (Next 7 Days)</h2>
            
            {upcomingBookings.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">📅</div>
                <p>No upcoming check-ins in the next 7 days</p>
              </div>
            ) : (
              <div className="bookings-table-container">
                <table className="bookings-table">
                  <thead>
                    <tr>
                      <th>Booking ID</th>
                      <th>Guest</th>
                      <th>Room/Type</th>
                      <th>Check-in</th>
                      <th>Guests</th>
                      <th>Status</th>
                      <th>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {upcomingBookings.map((booking) => (
                      <tr key={booking._id}>
                        <td>
                          <Link 
                            to={`/admin/bookings?id=${booking._id}`}
                            style={{ color: 'var(--color-terracotta)', fontWeight: '500' }}
                          >
                            {booking.bookingId}
                          </Link>
                        </td>
                        <td>
                          <div>{booking.guestDetails?.name}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--color-earth-light)' }}>
                            {booking.guestDetails?.phone}
                          </div>
                        </td>
                        <td>
                          {booking.bookingType === 'group' 
                            ? 'Full Property' 
                            : booking.room?.name || 'Room'}
                        </td>
                        <td>{formatDate(booking.checkIn, 'MMM d, yyyy')}</td>
                        <td>{booking.guests}</td>
                        <td>
                          <span className={`status-badge ${booking.bookingStatus}`}>
                            {booking.bookingStatus}
                          </span>
                        </td>
                        <td>{formatPrice(booking.totalAmount)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </AdminLayout>
  )
}

export default AdminDashboard
