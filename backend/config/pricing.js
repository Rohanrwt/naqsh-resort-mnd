// Naqsh Resort Pricing Configuration
// All prices in INR (₹)

const PRICING = {
  // Room Categories with base capacity
  rooms: {
    deluxe_garden: {
      name: 'Deluxe Garden',
      type: 'Double',
      capacity: 2,
      description: 'Wake up to valley silence & birdsong',
      amenities: ['Garden View', 'Private Balcony', 'Queen Bed', 'Attached Bathroom'],
      weekday: {
        roomOnly: 1700,
        mapai: 2700
      },
      weekend: {
        roomOnly: 2200,
        mapai: 3200
      }
    },
    family_group: {
      name: 'Family / Group Room',
      type: 'Quad',
      capacity: 4,
      description: 'Space for stories, laughter & late-night chai',
      amenities: ['Spacious Layout', 'Two Queen Beds', 'Valley View', 'Extra Seating'],
      weekday: {
        roomOnly: 2700,
        mapai: 4300
      },
      weekend: {
        roomOnly: 3500,
        mapai: 5500
      }
    },
    premium_valley: {
      name: 'Premium Valley View',
      type: 'Double',
      capacity: 2,
      description: 'Where the mountains meet your morning coffee',
      amenities: ['Panoramic Valley View', 'Premium Furnishing', 'King Bed', 'Private Deck'],
      weekday: {
        roomOnly: 2000,
        mapai: 3000
      },
      weekend: {
        roomOnly: 2600,
        mapai: 3600
      }
    }
  },

  // Group Trip / Full Property Buyout
  groupTrip: {
    pricePerNight: 60000,
    maxGuests: 30,
    totalRooms: 12,
    inclusions: [
      'All 12 rooms exclusively yours',
      'Private bonfire setup',
      'Barbeque arrangement',
      'Music night with speakers',
      'Common areas exclusively yours',
      'Dedicated staff'
    ],
    description: 'Private bonfire & music night — no outsiders'
  },

  // Meal Plans
  mealPlans: {
    roomOnly: {
      name: 'Room Only',
      code: 'RO',
      description: 'Accommodation only'
    },
    mapai: {
      name: 'MAPAI',
      code: 'MAPAI',
      description: 'Breakfast + Dinner included'
    }
  }
};

// Weekend days (Friday and Saturday nights)
const WEEKEND_DAYS = [5, 6]; // 0 = Sunday, 5 = Friday, 6 = Saturday

// Check if a date is a weekend
const isWeekend = (date) => {
  const day = new Date(date).getDay();
  return WEEKEND_DAYS.includes(day);
};

// Calculate price for a room booking
const calculateRoomPrice = (roomCategory, mealPlan, checkIn, checkOut) => {
  const room = PRICING.rooms[roomCategory];
  if (!room) return null;

  const start = new Date(checkIn);
  const end = new Date(checkOut);
  let totalPrice = 0;
  let nights = 0;
  let breakdown = [];

  const current = new Date(start);
  while (current < end) {
    const isWeekendNight = isWeekend(current);
    const pricing = isWeekendNight ? room.weekend : room.weekday;
    const nightPrice = mealPlan === 'mapai' ? pricing.mapai : pricing.roomOnly;
    
    breakdown.push({
      date: current.toISOString().split('T')[0],
      isWeekend: isWeekendNight,
      price: nightPrice
    });
    
    totalPrice += nightPrice;
    nights++;
    current.setDate(current.getDate() + 1);
  }

  return {
    roomCategory,
    roomName: room.name,
    mealPlan,
    nights,
    totalPrice,
    breakdown
  };
};

// Calculate price for group booking
const calculateGroupPrice = (checkIn, checkOut) => {
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  
  return {
    pricePerNight: PRICING.groupTrip.pricePerNight,
    nights,
    totalPrice: nights * PRICING.groupTrip.pricePerNight,
    maxGuests: PRICING.groupTrip.maxGuests,
    inclusions: PRICING.groupTrip.inclusions
  };
};

module.exports = {
  PRICING,
  WEEKEND_DAYS,
  isWeekend,
  calculateRoomPrice,
  calculateGroupPrice
};
