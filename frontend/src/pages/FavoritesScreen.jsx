import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart } from 'lucide-react';
import PetCard from '../components/PetCard';
import { mockPets } from '../data/mockData';

const FavoritesScreen = () => {
  const navigate = useNavigate();
  const [favoritedPets, setFavoritedPets] = useState(['1', '3', '5']); // Mock favorited IDs

  const handleFavorite = (petId) => {
    setFavoritedPets(prev => 
      prev.includes(petId)
        ? prev.filter(id => id !== petId)
        : [...prev, petId]
    );
  };

  const favoritePets = mockPets.filter(pet => favoritedPets.includes(pet.id));

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="px-4 py-6">
          <h1 className="text-2xl font-bold text-gray-900">Favorites</h1>
          <p className="text-sm text-gray-600 mt-1">
            {favoritePets.length} {favoritePets.length === 1 ? 'pet' : 'pets'} saved
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-4">
        {favoritePets.length > 0 ? (
          <div className="grid grid-cols-2 gap-4">
            {favoritePets.map(pet => (
              <PetCard
                key={pet.id}
                pet={pet}
                onClick={(id) => navigate(`/pet/${id}`)}
                onFavorite={handleFavorite}
                isFavorited={true}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <Heart className="w-10 h-10 text-gray-300" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No Favorites Yet</h3>
            <p className="text-gray-600 text-center mb-6 px-8">
              Start adding pets to your favorites to see them here
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FavoritesScreen;
