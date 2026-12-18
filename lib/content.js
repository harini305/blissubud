// Every fact here comes from blissubudsparesort.com (see docs/source-audit/03-content-inventory.md).

export const contact = {
  address: 'Jl. Raya Sanggingan, Kedewatan, Ubud, Gianyar, Bali 80561',
  phone: '+62 361 979 272',
  phoneHref: 'tel:+62361979272',
  email: 'blissubud@gmail.com',
  whatsapp: '+62 81 338 971 862',
  waNumber: '6281338971862',
  instagram: 'https://www.instagram.com/blissubud/',
  facebook: 'https://www.facebook.com/people/Bliss-Ubud-Spa-Resort/100046868173738/',
  tiktok: 'https://www.tiktok.com/@blissubudsparesort',
};

export const nav = [
  ['Stay', '#stay'],
  ['Packages', '#packages'],
  ['Yoga', '#yoga'],
  ['Grounds', '#grounds'],
  ['Around', '#around'],
];

export const heroSlides = [
  { base: '/img/hero-resort', alt: 'Bliss Ubud Spa Resort lit at dusk above the rice field', origin: [0.22, 0.86] },
  { base: '/img/hero-lagoon', alt: 'Lagoon pool with sun loungers under the palms', origin: [0.7, 0.72] },
  { base: '/img/hero-breakfast', alt: 'Couple with a floating breakfast in the villa pool beside the rice field', origin: [0.52, 0.66] },
  { base: '/img/hero-villa', alt: 'Private pool villa at dusk facing the paddies', origin: [0.8, 0.8] },
];

export const rooms = [
  { id: 'OBPPV', name: 'One Bedroom Private Pool Villa', size: '150 sqm', guests: '2 adults + 1 child', view: 'Rice field view', img: '/img/room-villa.webp', alt: 'Canopy bed in the one-bedroom private pool villa' },
  { id: 'LS', name: 'Luxury Suite', size: '30 sqm', guests: '2 adults', view: 'Rice field and pool view', img: '/img/room-luxury.webp', alt: 'Luxury Suite with canopy bed and balcony' },
  { id: 'SRF', name: 'Suite Rice Field', size: '30 sqm', guests: '2 adults + 1 child', view: 'Rice field view', img: '/img/room-suite.webp', alt: 'Suite Rice Field bedroom opening to the balcony' },
  { id: 'DRFV', name: 'Deluxe Rice Field View', size: '26 sqm', guests: '2 adults + 1 child', view: 'Rice field from the balcony', img: '/img/room-deluxe-rice.webp', alt: 'Deluxe Rice Field View room with red daybed' },
  { id: 'DGV', name: 'Deluxe Garden View', size: '24 sqm', guests: '2 adults + 1 child', view: 'Tropical garden view', img: '/img/room-deluxe-garden.webp', alt: 'Deluxe Garden View room with canopy bed' },
];

// Petals are nights. Each count shows the real package or offer that fits it.
export const stays = {
  1: {
    name: 'Best Deal, book direct',
    price: [['Room rate', 'Up to 49% off'], ['Valid', 'Until 31 Dec 2028']],
    items: ['Daily breakfast', 'Welcome drink', 'Free shuttle to Ubud centre', 'Early check-in 11 AM, late check-out 1 PM when available', 'Free parking and Wi-Fi'],
    img: '/img/hero-breakfast-1280.webp', alt: 'Floating breakfast tray in the private pool', topic: 'Best Deal room rate',
  },
  2: {
    name: '2-Nights Honeymoon',
    price: [['Two nights', 'From IDR 9.700.000']],
    items: ['Suite Rice Field room', 'Bathtub and bed flower set-up', '2 floating breakfasts', 'Cakradara massage, 2 hours', 'Detox Body Spa, 2.5 hours', 'Romantic dinner with a bottle of wine', 'Ubud half-day tour'],
    img: '/img/pkg-honeymoon.webp', alt: 'Flower bath by the window over the rice field', topic: '2-Nights Honeymoon Package',
  },
  3: {
    name: '3-Nights Healing',
    price: [['Twin or double', 'IDR 5.800.000 pp'], ['Single', 'IDR 8.700.000']],
    items: ['Deluxe Rice Field room, daily breakfast', '3 yoga sessions', 'Spa Flower Bath, 2 hours', 'Cakradara Massage, 2 hours', '2 dinners', 'Purification ceremony', '1 day tour'],
    img: '/img/pkg-3.webp', alt: 'The bamboo yoga shala over the valley', topic: '3-Nights Healing Package',
  },
  4: {
    name: 'Stay 3 nights or more',
    price: [['Your gift', '30-minute spa'], ['Rate', 'Best Deal, up to 49% off']],
    items: ['30 minutes at Bliss Spa', 'Daily breakfast', 'Welcome drink', 'Free shuttle to Ubud centre', 'Free parking and Wi-Fi'],
    img: '/img/room-villa.webp', alt: 'Private pool villa bedroom', topic: 'Minimum 3 nights stay, 30 minutes spa',
  },
  5: {
    name: '5-Nights Healing',
    price: [['Twin or double', 'IDR 9.800.000 pp'], ['Single', 'IDR 14.500.000']],
    items: ['Deluxe Rice Field room, daily breakfast', '5 yoga classes', '4 spa sessions, Shirodara and Beauty of Bliss', '3 dinners', 'Purification at the Spring Water Temple', '2 day tours', 'Balinese offering lesson'],
    img: '/img/pkg-5.webp', alt: 'The yoga shala terrace above the rice terraces', topic: '5-Nights Healing Package',
  },
};

export const classes = [
  { id: 'morning', name: 'Morning Flow', time: '9:00 AM', days: 'Tuesday, Friday, Sunday', text: 'A gentle Vinyasa flow with breathing work, made for beginners.', img: '/img/yoga-morning.webp', alt: 'Group holding warrior pose in the shala' },
  { id: 'hatha', name: 'Hatha Yoga', time: '5:00 PM', days: 'Monday, Wednesday, Saturday', text: 'A slow, calm practice for balance and stress relief as the sun sets.', img: '/img/yoga-hatha.webp', alt: 'Guest in a standing pose at sunset in the shala' },
];

export const grounds = [
  { id: 'spa', name: 'Bliss Spa', img: '/img/spa.webp', alt: 'Warm oil massage at Bliss Spa', text: 'Head-to-toe care by our own therapists: traditional Balinese massage, a tropical fruit facial, manicure and pedicure. The healing packages add the Cakradara massage, Shirodara and the flower bath, and every stay of three nights or more comes with thirty minutes at the spa.' },
  { id: 'eat', name: 'Look Bee Coffee & Eatery', img: '/img/restaurant.webp', alt: 'Open-air Look Bee restaurant under a thatched roof', text: 'Our open-air restaurant serves European and Indonesian cooking from breakfast on, with a bar for the evening. Order breakfast to your verandah or balcony, or float it in a villa pool, then come back for happy hour.', offers: true },
  { id: 'pools', name: 'Three pools', img: '/img/pool.webp', alt: 'Tiered pool among the gardens', text: 'Three swimming pools step through the landscaped gardens and look straight over the rice fields. Find a lounger under the palms, swim between the levels, or keep a whole pool to yourself in the One Bedroom Private Pool Villa.' },
  { id: 'gym', name: 'Gym', img: '/img/gym.webp', alt: 'Fully equipped gym with garden windows', text: 'A fully equipped gym with a treadmill, free weights and a power rack, open to every guest. The windows look into the garden, so a morning session sits easily before Morning Flow in the shala or a swim in the pools.' },
];

export const offers = [
  { name: 'Happy hour', line: 'Buy 2, get 1 free', back: 'Daily, 2 to 4 PM. Not valid for the signature cocktail.', img: '/img/happy-hour.webp', alt: 'Pineapple cocktail' },
  { name: 'Beer bucket', line: 'Free French fries', back: 'Order one beer bucket and the fries are on us.', img: '/img/beer.webp', alt: 'Bucket of Bintang on ice' },
];

export const gallery = [
  { src: '/img/hero-resort-1280.webp', alt: 'The resort above the rice field at dusk' },
  { src: '/img/g-reception.webp', alt: 'A welcome at the carved reception' },
  { src: '/img/g-walk.webp', alt: 'Walkway beside a strip of rice field' },
  { src: '/img/shala.webp', alt: 'The bamboo yoga shala over the valley' },
  { src: '/img/g-bath.webp', alt: 'Carved bathroom with twin basins' },
  { src: '/img/hero-lagoon-1280.webp', alt: 'Lagoon pool under the palms' },
];

export const distances = [
  ['2 km', 'Campuhan Ridge Walk'],
  ['10 km', 'Ubud Art Market'],
  ['10 km', 'Tegallalang Rice Terraces'],
];

export const faqs = [
  ['Why Ubud for a wellness stay?', 'Ubud is surrounded by rice fields and known for yoga and spa culture. At Bliss you wake up to the paddies and have the shala, the spa and three pools within a short walk.'],
  ['Can I mix yoga with a lazy holiday?', 'Yes. Classes run six days a week in the Yoga Shala, and the rest of the day is yours for the pools, the spa or Look Bee Coffee & Eatery.'],
  ['What is there to do at the resort?', 'Swim in the three pools, book a treatment at Bliss Spa, train in the gym, or eat at Look Bee. Craft workshops and restaurants are within walking distance.'],
  ['What makes Bliss a wellness retreat?', 'Three pools over the rice fields, our own spa, and daily yoga in a bamboo shala, plus healing packages with ceremonies and day tours.'],
  ['What kinds of rooms are there?', 'Guestrooms, suites and one-bedroom private pool villas. Every room has air conditioning, a bathtub, hot and cold shower and a private veranda or balcony.'],
  ['Where exactly are you?', 'In Sanggingan, northern Ubud. The Campuhan Ridge Walk is about 2 km away; Ubud Art Market and the Tegallalang Rice Terraces are about 10 km.'],
];

export const topics = ['Make a booking', 'Package', 'Yoga class', 'Spa', 'Booking change (amendment, cancellation)', 'General enquiry', 'Feedback'];
