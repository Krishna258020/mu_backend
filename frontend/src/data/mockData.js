// Mock data for Mukshi pet marketplace
// Mock users for authentication
export const mockUsers = [
  {
    id: 'u1',
    name: 'Rajesh Kumar',
    email: 'rajesh@example.com',
    phone: '9876543210',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh',
    role: 'common',
    verified: true,
    premium: true,
    address: '123 MG Road',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400001'
  },
  {
    id: 'u2',
    name: 'Dr. Priya Sharma',
    email: 'priya@example.com',
    phone: '9876543211',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
    role: 'doctor',
    verified: true,
    premium: false,
    address: '456 Park Street',
    city: 'Delhi',
    state: 'Delhi',
    pincode: '110001'
  },
  {
    id: 'u3',
    name: 'Amit Patel',
    email: 'amit@example.com',
    phone: '9876543212',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amit',
    role: 'petservice',
    verified: false,
    premium: false,
    address: '789 Brigade Road',
    city: 'Bangalore',
    state: 'Karnataka',
    pincode: '560001'
  }
];

export const petCategories = [
  { id: 'all', name: 'All Pets', icon: 'PawPrint' },
  { id: 'dogs', name: 'Dogs', icon: 'Dog' },
  { id: 'cats', name: 'Cats', icon: 'Cat' },
  { id: 'birds', name: 'Birds', icon: 'Bird' },
  { id: 'fish', name: 'Fish', icon: 'Fish' },
  { id: 'rabbits', name: 'Rabbits', icon: 'Rabbit' },
  { id: 'exotic', name: 'Exotic', icon: 'Bug' }
];

export const mockPets = [
  {
    id: '1',
    name: 'Golden Retriever Puppy',
    category: 'dogs',
    breed: 'Golden Retriever',
    age: '3 months',
    gender: 'Male',
    price: 25000,
    location: 'Mumbai, Maharashtra',
    distance: '2.5 km',
    images: [
      'https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=800',
      'https://images.unsplash.com/photo-1552053831-71594a27632d?w=800',
      'https://images.unsplash.com/photo-1558788353-f76d92427f16?w=800'
    ],
    description: 'Healthy and vaccinated golden retriever puppy. Very playful and friendly with kids. All vaccination done.',
    seller: {
      id: 's1',
      name: 'Rajesh Kumar',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh',
      verified: true,
      premium: true,
      rating: 4.8,
      totalSales: 24,
      memberSince: '2023'
    },
    vaccinated: true,
    certified: true,
    featured: true,
    postedDate: '2024-01-15'
  },
  {
    id: '2',
    name: 'Persian Cat',
    category: 'cats',
    breed: 'Persian',
    age: '6 months',
    gender: 'Female',
    price: 18000,
    location: 'Delhi, NCR',
    distance: '5.2 km',
    images: [
      'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=800',
      'https://images.unsplash.com/photo-1595433707802-6b2626ef1c91?w=800'
    ],
    description: 'Beautiful white Persian cat. Very calm and loving. Litter trained.',
    seller: {
      id: 's2',
      name: 'Priya Sharma',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
      verified: true,
      premium: false,
      rating: 4.5,
      totalSales: 12,
      memberSince: '2023'
    },
    vaccinated: true,
    certified: false,
    featured: false,
    postedDate: '2024-01-18'
  },
  {
    id: '3',
    name: 'Labrador Puppy',
    category: 'dogs',
    breed: 'Labrador Retriever',
    age: '2 months',
    gender: 'Female',
    price: 22000,
    location: 'Bangalore, Karnataka',
    distance: '3.8 km',
    images: [
      'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800',
      'https://images.unsplash.com/photo-1568572933382-74d440642117?w=800'
    ],
    description: 'Adorable chocolate labrador puppy. Active and healthy.',
    seller: {
      id: 's3',
      name: 'Amit Patel',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amit',
      verified: false,
      premium: false,
      rating: 4.2,
      totalSales: 5,
      memberSince: '2024'
    },
    vaccinated: true,
    certified: true,
    featured: true,
    postedDate: '2024-01-20'
  },
  {
    id: '4',
    name: 'Budgerigar Pair',
    category: 'birds',
    breed: 'Budgerigar',
    age: '1 year',
    gender: 'Pair',
    price: 3000,
    location: 'Pune, Maharashtra',
    distance: '7.1 km',
    images: [
      'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=800'
    ],
    description: 'Beautiful budgie pair. Healthy and active. Cage included.',
    seller: {
      id: 's4',
      name: 'Sneha Desai',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha',
      verified: true,
      premium: false,
      rating: 4.6,
      totalSales: 8,
      memberSince: '2023'
    },
    vaccinated: false,
    certified: false,
    featured: false,
    postedDate: '2024-01-19'
  },
  {
    id: '5',
    name: 'German Shepherd',
    category: 'dogs',
    breed: 'German Shepherd',
    age: '4 months',
    gender: 'Male',
    price: 30000,
    location: 'Hyderabad, Telangana',
    distance: '4.5 km',
    images: [
      'https://images.unsplash.com/photo-1568393691622-c7ba131d63b4?w=800',
      'https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?w=800'
    ],
    description: 'Pure breed German Shepherd with KCI papers. Excellent temperament.',
    seller: {
      id: 's1',
      name: 'Rajesh Kumar',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh',
      verified: true,
      premium: true,
      rating: 4.8,
      totalSales: 24,
      memberSince: '2023'
    },
    vaccinated: true,
    certified: true,
    featured: true,
    postedDate: '2024-01-16'
  },
  {
    id: '6',
    name: 'Siamese Kitten',
    category: 'cats',
    breed: 'Siamese',
    age: '3 months',
    gender: 'Male',
    price: 15000,
    location: 'Chennai, Tamil Nadu',
    distance: '6.3 km',
    images: [
      'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=800'
    ],
    description: 'Beautiful blue-eyed Siamese kitten. Very playful.',
    seller: {
      id: 's5',
      name: 'Meera Krishnan',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Meera',
      verified: false,
      premium: false,
      rating: 4.3,
      totalSales: 3,
      memberSince: '2024'
    },
    vaccinated: true,
    certified: false,
    featured: false,
    postedDate: '2024-01-21'
  }
];

export const filterOptions = {
  priceRanges: [
    { label: 'Under ₹5,000', min: 0, max: 5000 },
    { label: '₹5,000 - ₹15,000', min: 5000, max: 15000 },
    { label: '₹15,000 - ₹30,000', min: 15000, max: 30000 },
    { label: 'Above ₹30,000', min: 30000, max: 999999 }
  ],
  ageRanges: [
    { label: '0-3 months', value: '0-3' },
    { label: '3-6 months', value: '3-6' },
    { label: '6-12 months', value: '6-12' },
    { label: '1+ years', value: '1+' }
  ],
  gender: ['Male', 'Female', 'Pair'],
  sortOptions: [
    { label: 'Recently Added', value: 'recent' },
    { label: 'Price: Low to High', value: 'price_asc' },
    { label: 'Price: High to Low', value: 'price_desc' },
    { label: 'Distance: Nearest', value: 'distance' }
  ]
};
