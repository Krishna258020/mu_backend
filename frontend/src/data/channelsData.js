// Mock data for Channels/Reels feature

export const mockChannels = [
  {
    id: 'c1',
    userId: 's1',
    userName: 'Rajesh Kumar',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh',
    verified: true,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=400',
    caption: 'Training my Golden Retriever puppy! 🐕 #PetTraining #GoldenRetriever',
    likes: 1243,
    comments: 87,
    shares: 34,
    postedDate: '2024-01-20',
    category: 'dogs'
  },
  {
    id: 'c2',
    userId: 's2',
    userName: 'Priya Sharma',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
    verified: true,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400',
    caption: 'My Persian cat loves playing! 😻 #CatsOfInstagram #PersianCat',
    likes: 2156,
    comments: 123,
    shares: 56,
    postedDate: '2024-01-19',
    category: 'cats'
  },
  {
    id: 'c3',
    userId: 's3',
    userName: 'Amit Patel',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amit',
    verified: false,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400',
    caption: 'Labrador puppy first bath experience! 🛁 #PuppyLove #Labrador',
    likes: 3421,
    comments: 234,
    shares: 89,
    postedDate: '2024-01-18',
    category: 'dogs'
  },
  {
    id: 'c4',
    userId: 's4',
    userName: 'Sneha Desai',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha',
    verified: true,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400',
    caption: 'My budgies singing together! 🎵 #Birds #BudgieLove',
    likes: 987,
    comments: 45,
    shares: 23,
    postedDate: '2024-01-17',
    category: 'birds'
  },
  {
    id: 'c5',
    userId: 's1',
    userName: 'Rajesh Kumar',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh',
    verified: true,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1568393691622-c7ba131d63b4?w=400',
    caption: 'German Shepherd puppy learning commands 🎓 #DogTraining #GermanShepherd',
    likes: 2890,
    comments: 156,
    shares: 67,
    postedDate: '2024-01-16',
    category: 'dogs'
  },
  {
    id: 'c6',
    userId: 's5',
    userName: 'Meera Krishnan',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Meera',
    verified: false,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=400',
    caption: 'Siamese kitten exploring the house! 🏠 #SiameseCat #KittenLife',
    likes: 1567,
    comments: 92,
    shares: 41,
    postedDate: '2024-01-15',
    category: 'cats'
  }
];
export const mockProfiles = [
  {
    id: "c1",
    username: "puppyworld",
    name: "Puppy World 🐶",
    avatar: "/assets/avatar1.jpg",
    bio: "Daily puppy reels 🐾 | Adoption & care tips",
    followers: 18200,
    following: 12,
    verified: true,
    reels: [
      {
        id: "r1",
        thumbnail: "/assets/reel1.jpg",
        videoUrl: "/videos/reel1.mp4",
        views: 12000
      },
      {
        id: "r2",
        thumbnail: "/assets/reel2.jpg",
        videoUrl: "/videos/reel2.mp4",
        views: 8400
      },
      {
        id: "r3",
        thumbnail: "/assets/reel3.jpg",
        videoUrl: "/videos/reel3.mp4",
        views: 22000
      }
    ]
  }
];
