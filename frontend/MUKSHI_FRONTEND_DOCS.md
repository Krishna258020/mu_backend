# Mukshi Pet Marketplace - Frontend Documentation

## Overview
Premium, production-ready frontend UI for Mukshi pet marketplace app. Built with modern React, mobile-first design, and ready for backend integration.

## Tech Stack
- **React 19** - Latest version with functional components
- **React Router** - Navigation and routing
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Premium UI components
- **Axios** - API integration (placeholders ready)
- **Lucide React** - Modern icon library

## Design System

### Brand Colors
- **Primary Green**: `#10B981` (Emerald 500) - Main brand color
- **Accent Orange**: `#FF6B35` - Call-to-action, featured items
- **Background**: Gray 50 for screens, White for cards
- **Text**: Gray 900 (primary), Gray 600 (secondary)

### Typography
- Headings: Bold, 2xl-3xl
- Body: Regular, sm-base
- Labels: Medium, sm

### Component Patterns
- **Rounded Corners**: 2xl for cards, xl for inputs/buttons
- **Shadows**: Subtle sm shadows, hover to xl
- **Spacing**: Generous padding (p-4, py-6)
- **Transitions**: 200-300ms duration for smooth interactions

## Project Structure

```
/app/frontend/src/
├── components/
│   ├── ui/                    # shadcn/ui base components
│   │   ├── button.jsx
│   │   ├── input.jsx
│   │   ├── badge.jsx
│   │   ├── avatar.jsx
│   │   ├── dialog.jsx
│   │   ├── select.jsx
│   │   └── ... (20+ components)
│   ├── PetCard.jsx           # Reusable pet listing card
│   └── BottomNav.jsx         # Mobile bottom navigation
│
├── pages/
│   ├── SplashScreen.jsx      # App entry with logo animation
│   ├── LoginScreen.jsx       # Phone + password authentication
│   ├── RegisterScreen.jsx    # New user registration
│   ├── HomeScreen.jsx        # Main feed with category filters
│   ├── PetDetailScreen.jsx   # Full pet details with seller info
│   ├── CreateListingScreen.jsx  # Form to list new pets
│   ├── ProfileScreen.jsx     # User profile with listings
│   ├── FavoritesScreen.jsx   # Saved/favorited pets
│   └── MessagesScreen.jsx    # Conversations with buyers/sellers
│
├── data/
│   └── mockData.js           # Mock data for all features
│
├── utils/
│   └── helpers.js            # Utility functions (formatPrice, validation)
│
├── hooks/
│   └── use-toast.js          # Toast notification hook
│
├── App.js                    # Main router and layout
├── App.css                   # Global styles
└── index.css                 # Tailwind config + animations
```

## Screen Guide

### 1. Splash Screen (`/`)
- **Auto-redirects** to `/login` after 2.5 seconds
- Features animated logo with brand colors
- Loading indicator animation

### 2. Login Screen (`/login`)
- **Fields**: Phone number (10 digits), Password
- **Validation**: Client-side validation included
- **Links**: "Forgot Password?", "Register Now"
- **Backend TODO**: Connect to `/api/auth/login` endpoint

### 3. Register Screen (`/register`)
- **Fields**: Name, Phone, Email, Password, Confirm Password
- **Validation**: All fields validated
- **Backend TODO**: Connect to `/api/auth/register` endpoint

### 4. Home Screen (`/home`)
- **Features**:
  - Location display with "Change" option
  - Search bar with filter button
  - Category tabs (All, Dogs, Cats, Birds, Fish, Rabbits, Exotic)
  - Pet cards in 2-column grid
  - Heart icon to favorite/unfavorite
- **Bottom Nav**: Home, Favorites, Sell, Messages, Profile
- **Backend TODO**: 
  - Fetch pets: `GET /api/pets?category={category}&search={query}`
  - Toggle favorite: `POST /api/favorites/{petId}`

### 5. Pet Detail Screen (`/pet/:id`)
- **Features**:
  - Image carousel with indicators
  - Pet details (breed, age, gender, vaccination status)
  - Description
  - Seller profile card with:
    - Avatar, name, verification badge
    - Rating, total sales, member since
    - Premium badge (if applicable)
  - Bottom action bar: Call & Chat buttons
- **Backend TODO**: 
  - Fetch pet: `GET /api/pets/{id}`
  - Contact seller: `POST /api/messages/start`

### 6. Create Listing Screen (`/create-listing`)
- **Features**:
  - Image upload (up to 5 photos with preview)
  - Form fields: Name, Category, Breed, Age, Gender, Price, Location, Description
  - Checkboxes: Vaccinated, Certified
  - Full validation
- **Backend TODO**: 
  - Upload images: `POST /api/upload/images`
  - Create listing: `POST /api/pets`

### 7. Profile Screen (`/profile`)
- **Features**:
  - User avatar and info display
  - Premium badge
  - Stats: Sales, Rating, Active Listings
  - Tabs: "My Listings" and "Sold"
  - Edit profile button
  - Logout button
- **Backend TODO**: 
  - Fetch profile: `GET /api/user/profile`
  - Fetch user listings: `GET /api/user/listings`
  - Update profile: `PUT /api/user/profile`

### 8. Favorites Screen (`/favorites`)
- **Features**:
  - Grid of favorited pets
  - Empty state if no favorites
  - Same card component as home
- **Backend TODO**: 
  - Fetch favorites: `GET /api/favorites`

### 9. Messages Screen (`/messages`)
- **Features**:
  - List of conversations
  - Shows: Avatar, name, last message, timestamp, unread count
  - Pet name indicator
  - Empty state if no messages
- **Backend TODO**: 
  - Fetch conversations: `GET /api/messages/conversations`
  - Navigate to chat: `/chat/{userId}` (needs implementation)

## API Integration Guide

All API integration points are marked with `// TODO: API integration` comments in the code.

### Environment Setup
Backend URL is configured in `/app/frontend/.env`:
```
REACT_APP_BACKEND_URL=<your-backend-url>
```

### API Client Pattern
```javascript
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Example API call
const fetchPets = async (category, searchQuery) => {
  try {
    const response = await axios.get(`${API}/pets`, {
      params: { category, search: searchQuery }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching pets:', error);
    throw error;
  }
};
```

### Recommended API Endpoints

#### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

#### Pets
- `GET /api/pets` - List pets (with filters: category, search, price, distance)
- `GET /api/pets/{id}` - Get single pet details
- `POST /api/pets` - Create new listing
- `PUT /api/pets/{id}` - Update listing
- `DELETE /api/pets/{id}` - Delete listing

#### User
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update profile
- `GET /api/user/listings` - Get user's listings
- `GET /api/user/sold` - Get sold items

#### Favorites
- `GET /api/favorites` - Get user's favorites
- `POST /api/favorites/{petId}` - Add to favorites
- `DELETE /api/favorites/{petId}` - Remove from favorites

#### Messages
- `GET /api/messages/conversations` - Get all conversations
- `GET /api/messages/{conversationId}` - Get messages in conversation
- `POST /api/messages` - Send message

#### Upload
- `POST /api/upload/images` - Upload images (multipart/form-data)

## Mock Data Structure

### Pet Object
```javascript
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
  images: ['url1', 'url2', 'url3'],
  description: 'Healthy and vaccinated...',
  seller: {
    id: 's1',
    name: 'Rajesh Kumar',
    avatar: 'url',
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
}
```

## Component Usage

### PetCard Component
```jsx
<PetCard
  pet={petObject}
  onClick={(id) => navigate(`/pet/${id}`)}
  onFavorite={(petId) => handleFavorite(petId)}
  isFavorited={favoritedPets.includes(pet.id)}
/>
```

### Bottom Navigation
Automatically shown on: Home, Favorites, Messages, Profile
Hidden on: Splash, Login, Register, Create Listing, Pet Detail

### Toast Notifications
```javascript
import { useToast } from '../hooks/use-toast';

const { toast } = useToast();

toast({
  title: 'Success!',
  description: 'Your action was completed',
});
```

## Validation Functions

Located in `/app/frontend/src/utils/helpers.js`:

```javascript
// Phone validation (10 digits starting with 6-9)
validatePhoneNumber(phone)

// Password validation (minimum 6 characters)
validatePassword(password)

// Price formatting (INR currency)
formatPrice(price)

// Distance formatting
formatDistance(distance)

// Time ago formatting
getTimeAgo(dateString)
```

## Responsive Design

### Mobile-First Approach
- **Base design**: 375px width (iPhone SE)
- **Optimized for**: 375px - 428px
- **Safe areas**: Accounted for notches and home indicators
- **Touch targets**: Minimum 44x44px for all interactive elements

### Grid System
- **Home/Favorites**: 2-column grid on mobile
- **Responsive spacing**: Consistent 4-unit (16px) padding
- **Max width**: Content constrained to 428px on larger screens

## Performance Optimizations

1. **Lazy loading**: Images load on demand
2. **Debounced search**: 300ms delay on search input
3. **Optimized re-renders**: React.memo on PetCard
4. **Smooth animations**: CSS transforms, not position changes
5. **Image optimization**: Quality settings for fast loading

## Browser Support

- Chrome 90+
- Safari 14+
- Firefox 88+
- Edge 90+

## Running the App

```bash
# Install dependencies (if needed)
cd /app/frontend
yarn install

# Start development server
yarn start

# Build for production
yarn build
```

## Next Steps for Backend Integration

1. **Set up authentication**:
   - Implement JWT token storage (localStorage or httpOnly cookies)
   - Add auth context/provider
   - Implement protected routes

2. **Replace mock data**:
   - Update all `mockData.js` imports with API calls
   - Add loading states
   - Add error handling

3. **Implement real-time features** (optional):
   - WebSocket for chat messages
   - Live notifications for new messages

4. **Add image upload**:
   - Integrate with cloud storage (S3, Cloudinary)
   - Add image compression before upload
   - Show upload progress

5. **Location services**:
   - Integrate Geolocation API
   - Google Maps integration for location picker
   - Calculate real distances

6. **Payment integration** (future):
   - Payment gateway for premium features
   - Featured listing purchases

## Key Features Ready for Backend

✅ Complete authentication UI
✅ Search and filters
✅ Category navigation
✅ Pet listing creation
✅ Favorites system
✅ Messaging interface
✅ User profiles
✅ Image upload UI
✅ Form validations
✅ Error handling patterns
✅ Loading state patterns
✅ Toast notifications
✅ Mobile-optimized navigation

## Design Highlights

- **Clean & Modern**: Minimal design with ample whitespace
- **Pet-Friendly**: Warm colors, rounded corners, friendly feel
- **Trust-Focused**: Verification badges, seller ratings, premium badges
- **Mobile-First**: Optimized for touch interactions
- **Smooth UX**: Micro-interactions, transitions, animations
- **Accessibility**: Proper contrast ratios, touch targets

## Contact

For questions about frontend implementation, refer to:
- Component comments in code
- `// TODO: API integration` markers
- Mock data structure in `/app/frontend/src/data/mockData.js`

---

**Status**: ✅ Frontend complete and ready for backend integration
**Last Updated**: January 2025
**Version**: 1.0.0
