// Mock data for Pet Service Providers

export const mockPetServices = [
  {
    id: 'ps1',
    providerName: 'Pawfect Grooming Studio',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=PG',
    serviceType: 'Grooming',
    description: 'Professional pet grooming with experienced groomers. We handle all breeds with care.',
    location: 'Malad West, Mumbai',
    distance: '1.8 km',
    rating: 4.8,
    totalReviews: 342,
    priceRange: '₹500 - ₹2000',
    phone: '+91 98765 43220',
    email: 'pawfect@example.com',
    verified: true,
    services: ['Bath & Blow Dry', 'Haircut & Styling', 'Nail Trimming', 'Teeth Cleaning'],
    availability: 'Mon-Sun, 9 AM - 7 PM',
    homeService: true,
    images: [
      'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400',
      'https://images.unsplash.com/photo-1522276498395-f4f68f7f8454?w=400'
    ]
  },
  {
    id: 'ps2',
    providerName: 'Happy Tails Boarding',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=HT',
    serviceType: 'Boarding',
    description: 'Safe and comfortable pet boarding facility with 24/7 supervision and care.',
    location: 'Whitefield, Bangalore',
    distance: '4.2 km',
    rating: 4.6,
    totalReviews: 218,
    priceRange: '₹300 - ₹800 per day',
    phone: '+91 98765 43221',
    email: 'happytails@example.com',
    verified: true,
    services: ['Day Boarding', 'Night Boarding', 'Long-term Stay', 'Play Area'],
    availability: '24/7',
    homeService: false,
    images: [
      'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400',
      'https://images.unsplash.com/photo-1544568104-5b7eb8189dd4?w=400'
    ]
  },
  {
    id: 'ps3',
    providerName: 'Smart Paws Training Academy',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=SP',
    serviceType: 'Training',
    description: 'Professional dog training with certified trainers. Basic to advanced training programs.',
    location: 'Dwarka, Delhi',
    distance: '3.5 km',
    rating: 4.9,
    totalReviews: 189,
    priceRange: '₹2000 - ₹15000',
    phone: '+91 98765 43222',
    email: 'smartpaws@example.com',
    verified: true,
    services: ['Basic Obedience', 'Advanced Training', 'Behavior Correction', 'Puppy Training'],
    availability: 'Mon-Sat, 8 AM - 6 PM',
    homeService: true,
    images: [
      'https://images.unsplash.com/photo-1558788353-f76d92427f16?w=400',
      'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400'
    ]
  },
  {
    id: 'ps4',
    providerName: 'Pet Taxi Services',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=PT',
    serviceType: 'Transportation',
    description: 'Safe pet transportation with AC vehicles. Airport pickup/drop and local transport.',
    location: 'Banjara Hills, Hyderabad',
    distance: '2.9 km',
    rating: 4.7,
    totalReviews: 156,
    priceRange: '₹200 - ₹1500',
    phone: '+91 98765 43223',
    email: 'pettaxi@example.com',
    verified: true,
    services: ['Local Transport', 'Airport Transfer', 'Inter-city Travel', 'Emergency Transport'],
    availability: '24/7',
    homeService: true,
    images: [
      'https://images.unsplash.com/photo-1560807707-8cc77767d783?w=400'
    ]
  },
  {
    id: 'ps5',
    providerName: 'Woof & Meow Daycare',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=WM',
    serviceType: 'Daycare',
    description: 'Premium pet daycare with play areas, socialization, and professional care.',
    location: 'Indiranagar, Bangalore',
    distance: '5.7 km',
    rating: 4.8,
    totalReviews: 267,
    priceRange: '₹400 - ₹1000 per day',
    phone: '+91 98765 43224',
    email: 'woofmeow@example.com',
    verified: true,
    services: ['Full Day Care', 'Half Day Care', 'Socialization', 'Activity Sessions'],
    availability: 'Mon-Sat, 7 AM - 8 PM',
    homeService: false,
    images: [
      'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400',
      'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400'
    ]
  },
  {
    id: 'ps6',
    providerName: 'Pet Photography Studio',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=PP',
    serviceType: 'Photography',
    description: 'Professional pet photography for special moments. Studio and outdoor shoots available.',
    location: 'Juhu, Mumbai',
    distance: '6.1 km',
    rating: 4.9,
    totalReviews: 198,
    priceRange: '₹2000 - ₹10000',
    phone: '+91 98765 43225',
    email: 'petphotography@example.com',
    verified: true,
    services: ['Studio Photoshoot', 'Outdoor Shoot', 'Event Photography', 'Video Recording'],
    availability: 'Mon-Sun, 10 AM - 6 PM',
    homeService: true,
    images: [
      'https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=400',
      'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400'
    ]
  }
];

export const serviceTypes = [
  { id: 'all', name: 'All Services' },
  { id: 'grooming', name: 'Grooming' },
  { id: 'boarding', name: 'Boarding' },
  { id: 'training', name: 'Training' },
  { id: 'transportation', name: 'Transportation' },
  { id: 'daycare', name: 'Daycare' },
  { id: 'photography', name: 'Photography' }
];
