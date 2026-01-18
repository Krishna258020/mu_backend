import React from 'react';
import { Heart, MapPin, BadgeCheck } from 'lucide-react';
import { formatPrice } from '../utils/helpers';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

const PetCard = ({ pet, onClick, onFavorite, isFavorited = false }) => {
  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onFavorite(pet.id);
  };

  return (
    <div
      onClick={() => onClick(pet.id)}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100 group"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={pet.images[0]}
          alt={pet.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 flex gap-2">
          {pet.featured && (
            <Badge className="bg-orange-500 text-white border-0 text-xs font-medium">
              Featured
            </Badge>
          )}
          {pet.certified && (
            <Badge className="bg-emerald-600 text-white border-0 text-xs font-medium">
              Certified
            </Badge>
          )}
        </div>

        {/* Favorite Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={handleFavoriteClick}
          className={`absolute top-3 right-3 rounded-full w-9 h-9 backdrop-blur-md ${
            isFavorited
              ? 'bg-red-500 hover:bg-red-600 text-white'
              : 'bg-white/80 hover:bg-white text-gray-700'
          } transition-all duration-200`}
        >
          <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
        </Button>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Pet Name & Verification */}
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-gray-900 text-base leading-tight line-clamp-1">
            {pet.name}
          </h3>
          {pet.seller.verified && (
            <BadgeCheck className="w-5 h-5 text-emerald-600 flex-shrink-0 ml-2" />
          )}
        </div>

        {/* Breed & Age */}
        <p className="text-sm text-gray-600 mb-3">
          {pet.breed} • {pet.age}
        </p>

        {/* Price */}
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-emerald-600">
            {formatPrice(pet.price)}
          </span>
          
          {/* Location */}
          <div className="flex items-center text-gray-500 text-xs">
            <MapPin className="w-3.5 h-3.5 mr-1" />
            <span className="line-clamp-1">{pet.distance}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PetCard;
