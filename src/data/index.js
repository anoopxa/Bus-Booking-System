// ─── Mock Data for Bus Booking System ────────────────────────────────────────

export const CITIES = [
  'Mumbai','Delhi','Bangalore','Chennai','Hyderabad','Pune','Kolkata','Ahmedabad',
  'Jaipur','Surat','Lucknow','Kanpur','Nagpur','Indore','Bhopal','Patna','Vadodara',
  'Goa','Kochi','Coimbatore','Mysore','Visakhapatnam','Agra','Varanasi','Amritsar'
]

export const OPERATORS = [
  { id:'op1', name:'RedBus Express', logo:'🚌', rating:4.5, reviews:2340 },
  { id:'op2', name:'Volvo Travels', logo:'🏆', rating:4.8, reviews:1820 },
  { id:'op3', name:'National Travels', logo:'🎯', rating:4.2, reviews:3100 },
  { id:'op4', name:'Royal Coach', logo:'👑', rating:4.6, reviews:980 },
  { id:'op5', name:'Express Line', logo:'⚡', rating:4.0, reviews:1450 },
]

export const BUS_TYPES = ['AC Seater','Non-AC Seater','AC Sleeper','Volvo Multi-Axle','Semi Sleeper']

const AMENITIES_SET = {
  premium: ['WiFi','Charging Point','Blanket','Water Bottle','GPS Tracking','CCTV','Emergency Support','Snacks'],
  standard: ['Charging Point','Water Bottle','GPS Tracking','CCTV','Emergency Support'],
  basic: ['GPS Tracking','Emergency Support'],
}

// Generate 40 buses
export const BUSES = Array.from({ length: 40 }, (_, i) => {
  const id = `bus_${i + 1}`
  const cities = [...CITIES].sort(() => Math.random() - 0.5)
  const from = cities[0]; const to = cities[1]
  const depH = 4 + Math.floor(Math.random() * 20)
  const depM = [0,15,30,45][Math.floor(Math.random()*4)]
  const dur = 3 + Math.floor(Math.random() * 12)
  const arrH = (depH + dur) % 24
  const arrM = depM
  const type = BUS_TYPES[Math.floor(Math.random() * BUS_TYPES.length)]
  const op = OPERATORS[Math.floor(Math.random() * OPERATORS.length)]
  const price = 200 + Math.floor(Math.random() * 1800)
  const totalSeats = [30, 36, 40, 42, 48][Math.floor(Math.random() * 5)]
  const bookedCount = Math.floor(Math.random() * (totalSeats - 4))
  const tier = price > 1200 ? 'premium' : price > 600 ? 'standard' : 'basic'
  const rating = 3.5 + Math.random() * 1.5

  // Generate seats
  const seats = Array.from({ length: totalSeats }, (_, si) => ({
    id: `S${si + 1}`,
    number: `${si + 1}`,
    status: si < bookedCount ? 'booked' : 'available',
    type: type.includes('Sleeper') ? 'sleeper' : 'seater',
    isFemale: si % 7 === 3 && si >= bookedCount,
    price: price + (si % 3 === 0 ? 50 : 0),
  }))

  return {
    id, from, to, type, price,
    operator: op,
    busNumber: `KA${10+i}-AB${1000+i}`,
    departure: `${String(depH).padStart(2,'0')}:${String(depM).padStart(2,'0')}`,
    arrival: `${String(arrH).padStart(2,'0')}:${String(arrM).padStart(2,'0')}`,
    duration: `${dur}h ${depM > 0 ? '30m' : '00m'}`,
    durationMinutes: dur * 60,
    totalSeats,
    availableSeats: totalSeats - bookedCount,
    rating: parseFloat(rating.toFixed(1)),
    reviews: 20 + Math.floor(Math.random() * 500),
    amenities: AMENITIES_SET[tier],
    seats,
    boardingPoints: [
      { id:'bp1', name:'Central Bus Stand', time: `${String(depH).padStart(2,'0')}:${String(depM).padStart(2,'0')}` },
      { id:'bp2', name:'City Junction', time: `${String(depH).padStart(2,'0')}:${String((depM+15)%60).padStart(2,'0')}` },
    ],
    droppingPoints: [
      { id:'dp1', name:'Main Bus Terminus', time: `${String(arrH).padStart(2,'0')}:${String(arrM).padStart(2,'0')}` },
      { id:'dp2', name:`${to} Central`, time: `${String((arrH+0)%24).padStart(2,'0')}:${String((arrM+20)%60).padStart(2,'0')}` },
    ],
    cancellationPolicy: 'Free cancellation up to 24 hours before departure. 50% refund within 24 hours.',
    liveTracking: Math.random() > 0.4,
  }
})

export const POPULAR_ROUTES = [
  { from:'Mumbai', to:'Pune', duration:'3h', price:299, bookings:4520 },
  { from:'Bangalore', to:'Chennai', duration:'6h', price:599, bookings:3800 },
  { from:'Delhi', to:'Jaipur', duration:'5h', price:450, bookings:3200 },
  { from:'Hyderabad', to:'Bangalore', duration:'8h', price:699, bookings:2900 },
  { from:'Mumbai', to:'Goa', duration:'10h', price:849, bookings:2600 },
  { from:'Chennai', to:'Coimbatore', duration:'5h', price:520, bookings:2100 },
]

export const OFFERS = [
  { id:'off1', code:'FIRST50', title:'First Ride Offer', desc:'50% off on your first booking', discount:50, type:'percent', minAmount:200, validTill:'2025-12-31', category:'first-time', color:'from-orange-500 to-red-500', icon:'🎉' },
  { id:'off2', code:'STUDENT20', title:'Student Discount', desc:'20% off for students with valid ID', discount:20, type:'percent', minAmount:300, validTill:'2025-12-31', category:'student', color:'from-blue-500 to-purple-500', icon:'🎓' },
  { id:'off3', code:'FLAT100', title:'Flat ₹100 Off', desc:'Get ₹100 off on bookings above ₹500', discount:100, type:'flat', minAmount:500, validTill:'2025-11-30', category:'seasonal', color:'from-green-500 to-teal-500', icon:'💚' },
  { id:'off4', code:'WEEKEND15', title:'Weekend Special', desc:'15% off on weekend travel', discount:15, type:'percent', minAmount:400, validTill:'2025-12-31', category:'seasonal', color:'from-purple-500 to-pink-500', icon:'🌟' },
  { id:'off5', code:'CASHBACK200', title:'Cashback Offer', desc:'Get ₹200 cashback on bookings above ₹800', discount:200, type:'flat', minAmount:800, validTill:'2025-10-31', category:'cashback', color:'from-yellow-500 to-orange-500', icon:'💰' },
  { id:'off6', code:'MONSOON30', title:'Monsoon Madness', desc:'30% off during monsoon season', discount:30, type:'percent', minAmount:250, validTill:'2025-09-30', category:'seasonal', color:'from-cyan-500 to-blue-500', icon:'🌧️' },
]

export const TESTIMONIALS = [
  { id:1, name:'Priya Sharma', city:'Mumbai', rating:5, text:'Excellent service! Booked Mumbai to Pune in 2 minutes. The seat selection UI is fantastic. Will use again!', avatar:'PS', date:'2 days ago' },
  { id:2, name:'Rahul Verma', city:'Delhi', rating:5, text:'Best bus booking platform. Got amazing discount with FIRST50 coupon. Journey was very comfortable.', avatar:'RV', date:'1 week ago' },
  { id:3, name:'Anitha Kumar', city:'Bangalore', rating:4, text:'Great experience overall! The bus was clean and on time. Customer support was very helpful.', avatar:'AK', date:'2 weeks ago' },
  { id:4, name:'Mohammed Ali', city:'Hyderabad', rating:5, text:'Booked for family trip to Goa. Excellent selection of buses. Digital ticket worked perfectly.', avatar:'MA', date:'3 weeks ago' },
  { id:5, name:'Sneha Patel', city:'Ahmedabad', rating:4, text:'Smooth booking process and great UI. The seat map was very intuitive. Highly recommended!', avatar:'SP', date:'1 month ago' },
  { id:6, name:'Arjun Nair', city:'Kochi', rating:5, text:'Outstanding platform! Real-time seat availability, easy cancellation, and fast refunds. 5 stars!', avatar:'AN', date:'1 month ago' },
]

export const FAQS = [
  { q:'How do I book a bus ticket?', a:'Search for your route, select your preferred bus, choose seats, fill passenger details, and complete payment. Your e-ticket will be generated instantly.' },
  { q:'Can I cancel my booking?', a:'Yes, you can cancel bookings from My Bookings section. Cancellation charges apply as per the policy. Free cancellation up to 24 hours before departure.' },
  { q:'What payment methods are accepted?', a:'We accept Credit/Debit cards, UPI, Net Banking, and Wallet payments. All transactions are secure and encrypted.' },
  { q:'How do I get my ticket?', a:'Your e-ticket is sent to your registered email. You can also view and download it from the My Bookings section in your dashboard.' },
  { q:'Is rescheduling allowed?', a:'Yes, rescheduling is allowed subject to seat availability. Reschedule charges may apply depending on the bus operator.' },
  { q:'What if my bus is cancelled?', a:'In case of bus cancellation, you will receive a full refund within 5-7 business days. You will be notified immediately via email and SMS.' },
]

export const WHY_CHOOSE_US = [
  { icon:'🛡️', title:'100% Secure Payments', desc:'Bank-grade SSL encryption ensures your payment information is always safe.' },
  { icon:'🎫', title:'Instant E-Ticket', desc:'Get your ticket instantly on email after booking. No physical ticket needed.' },
  { icon:'🔄', title:'Easy Cancellation', desc:'Cancel up to 24 hours before departure for a full refund. Hassle-free.' },
  { icon:'🏆', title:'Best Prices', desc:'Compare multiple operators and get the best prices for your journey.' },
  { icon:'📱', title:'Mobile Friendly', desc:'Book tickets on the go with our fully responsive mobile-optimized platform.' },
  { icon:'🎧', title:'24/7 Support', desc:'Round-the-clock customer support to assist you with any queries.' },
]

export const ADMIN_STATS = {
  totalUsers: 24580,
  totalBookings: 89340,
  totalBuses: 340,
  revenue: 4250000,
  todayBookings: 234,
  activeRoutes: 580,
}

// Generate mock bookings for demo user
export const MOCK_BOOKINGS = [
  {
    id:'BK001',
    busId:'bus_1',
    from:'Mumbai', to:'Pune',
    date:'2025-08-15',
    departureTime:'06:00', arrivalTime:'09:00',
    duration:'3h',
    seats:['5','6'],
    passengers:[
      { name:'Demo User', email:'demo@busgo.com', phone:'9876543210', gender:'Male', age:28, seat:'5' },
      { name:'Priya User', email:'priya@busgo.com', phone:'9876543211', gender:'Female', age:25, seat:'6' },
    ],
    operator:'RedBus Express', busType:'AC Seater',
    totalAmount:598, taxes:54, promoDiscount:0,
    status:'upcoming', paymentMethod:'UPI',
    bookedOn:'2025-07-20',
    boardingPoint:'Central Bus Stand',
    droppingPoint:'Pune Bus Terminus',
  },
  {
    id:'BK002',
    busId:'bus_5',
    from:'Bangalore', to:'Chennai',
    date:'2025-07-01',
    departureTime:'22:00', arrivalTime:'05:00',
    duration:'7h',
    seats:['12'],
    passengers:[{ name:'Demo User', email:'demo@busgo.com', phone:'9876543210', gender:'Male', age:28, seat:'12' }],
    operator:'Volvo Travels', busType:'AC Sleeper',
    totalAmount:850, taxes:76, promoDiscount:100,
    status:'completed', paymentMethod:'Credit Card',
    bookedOn:'2025-06-25',
    boardingPoint:'Majestic Bus Stand',
    droppingPoint:'Chennai Central',
  },
  {
    id:'BK003',
    busId:'bus_10',
    from:'Delhi', to:'Jaipur',
    date:'2025-06-10',
    departureTime:'07:30', arrivalTime:'12:30',
    duration:'5h',
    seats:['3'],
    passengers:[{ name:'Demo User', email:'demo@busgo.com', phone:'9876543210', gender:'Male', age:28, seat:'3' }],
    operator:'Royal Coach', busType:'Volvo Multi-Axle',
    totalAmount:650, taxes:58, promoDiscount:0,
    status:'cancelled', paymentMethod:'Debit Card',
    bookedOn:'2025-06-01',
    boardingPoint:'Kashmere Gate ISBT',
    droppingPoint:'Sindhi Camp',
  },
]

// Demo user
export const DEMO_USER = {
  id:'user_demo',
  name:'Demo User',
  email:'demo@busgo.com',
  phone:'9876543210',
  gender:'Male',
  dob:'1995-06-15',
  city:'Mumbai',
  avatar:'DU',
  memberSince:'2024-01-01',
  savedPassengers:[
    { id:'sp1', name:'Priya User', phone:'9876543211', gender:'Female', age:25, relation:'Friend' },
  ],
}
