# Naqsh Resort Booking System

A complete, production-ready booking system for Naqsh Resort, Mohanchatti (near Rishikesh).

## 🎯 Features

### Guest Features
- **Individual Room Booking**: Book from 3 room categories with dynamic pricing
- **Group Booking**: Full property buyout for events, weddings, corporate retreats
- **Real-time Availability**: Check room availability with weekend/weekday pricing
- **Meal Plan Selection**: Room Only or MAPAI (Breakfast + Dinner)
- **Conversion Optimized**: Scarcity indicators, social proof, risk reversal

### Admin Features
- **Dashboard**: Today's check-ins/outs, occupancy, revenue stats
- **Booking Management**: View, confirm, cancel, update bookings
- **Calendar View**: Visual booking overview by month
- **Manual Booking**: Add walk-in and phone bookings
- **Payment Tracking**: Record advances, track balances

## 🛠 Tech Stack

### Backend
- Node.js + Express.js
- MongoDB with Mongoose
- JWT Authentication
- RESTful API

### Frontend
- React 18 with React Router
- Vite for build tooling
- Custom CSS (no frameworks)
- Date-fns for date handling

## 📁 Project Structure

```
naqsh-resort/
├── backend/
│   ├── config/
│   │   ├── db.js           # MongoDB connection
│   │   └── pricing.js      # Pricing configuration
│   ├── controllers/
│   │   ├── bookingController.js
│   │   └── adminController.js
│   ├── middleware/
│   │   ├── auth.js         # JWT authentication
│   │   └── error.js        # Error handling
│   ├── models/
│   │   ├── Room.js
│   │   ├── Booking.js
│   │   ├── BlockedDate.js
│   │   └── Admin.js
│   ├── routes/
│   │   ├── bookingRoutes.js
│   │   └── adminRoutes.js
│   ├── server.js           # Entry point
│   ├── seed.js             # Database seeder
│   └── package.json
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── Navigation.jsx
    │   │   ├── Footer.jsx
    │   │   ├── RoomCard.jsx
    │   │   ├── BookingForm.jsx
    │   │   └── AdminLayout.jsx
    │   ├── pages/
    │   │   ├── HomePage.jsx
    │   │   ├── RoomsPage.jsx
    │   │   ├── GroupBookingPage.jsx
    │   │   ├── BookingPage.jsx
    │   │   ├── ConfirmationPage.jsx
    │   │   ├── ContactPage.jsx
    │   │   └── admin/
    │   │       ├── AdminLogin.jsx
    │   │       ├── AdminDashboard.jsx
    │   │       ├── AdminBookings.jsx
    │   │       └── AdminCalendar.jsx
    │   ├── styles/
    │   │   └── main.css
    │   ├── utils/
    │   │   ├── api.js
    │   │   └── dates.js
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### Backend Setup

1. Navigate to backend:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/naqsh_resort
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
ADMIN_EMAIL=admin@naqshresort.com
ADMIN_PASSWORD=NaqshAdmin@2024
```

4. Seed the database (creates admin user and rooms):
```bash
node seed.js
```

5. Start the server:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to frontend:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Open http://localhost:3000

### Admin Access
- URL: http://localhost:3000/admin
- Email: admin@naqshresort.com
- Password: NaqshAdmin@2024

## 📊 Business Logic

### Room Categories
| Category | Type | Capacity | Weekday | Weekend |
|----------|------|----------|---------|---------|
| Deluxe Garden | Double | 2 | ₹1,700 | ₹2,200 |
| Family/Group | Quad | 4 | ₹2,700 | ₹3,500 |
| Premium Valley | Double | 2 | ₹2,000 | ₹2,600 |

*MAPAI adds ₹1,000-1,600 per night for breakfast + dinner*

### Group Booking
- Flat rate: ₹60,000/night
- Includes all 12 rooms
- Max capacity: 30 guests
- Blocks entire property

### Conflict Rules
1. If group booking exists → no room bookings allowed
2. If any room booking exists → group booking blocked
3. Weekends = Friday & Saturday nights

## 🎨 Design Philosophy

- **Organic Mountain Lodge** aesthetic
- **Warm, earthy colors**: Forest green, terracotta, sand
- **Typography**: Cormorant Garamond (display) + DM Sans (body)
- **No generic AI look**: Real language, honest copy, no stock phrases
- **Conversion Psychology**: Real scarcity, social proof, risk reversal

## 📱 Pages

### Public
- `/` - Homepage with hero, rooms preview, testimonials
- `/rooms` - Detailed room information and pricing
- `/group-booking` - Full property buyout information
- `/book` - Booking flow with availability check
- `/confirmation/:id` - Booking confirmation
- `/contact` - Contact information and directions

### Admin
- `/admin` - Login page
- `/admin/dashboard` - Overview and stats
- `/admin/bookings` - Booking management
- `/admin/calendar` - Calendar view

## 🔐 API Endpoints

### Public
- `POST /api/bookings/check-availability` - Check room availability
- `POST /api/bookings` - Create new booking
- `GET /api/bookings/:id` - Get booking details
- `GET /api/bookings/pricing` - Get pricing info

### Admin (Protected)
- `POST /api/admin/login` - Admin authentication
- `GET /api/admin/me` - Get current admin
- `GET /api/admin/dashboard` - Dashboard stats
- `GET /api/bookings` - List all bookings
- `PUT /api/bookings/:id/status` - Update booking
- `GET /api/bookings/admin/calendar` - Calendar data
- `POST /api/admin/block-dates` - Block dates
- `DELETE /api/admin/block-dates` - Unblock dates

## 🚀 Deployment

### Backend (e.g., Railway, Render)
1. Set environment variables
2. Deploy with `npm start`
3. Ensure MongoDB connection string is set

### Frontend (e.g., Vercel, Netlify)
1. Set `VITE_API_URL` to your backend URL
2. Build: `npm run build`
3. Deploy `dist` folder

## 📝 License

MIT License - Built for Naqsh Resort

---

**Built with ❤️ for authentic mountain hospitality**
