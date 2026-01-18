import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Heart, Share2, Phone, MessageCircle, MapPin, Calendar, BadgeCheck, Star, Shield } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { mockPets } from '../data/mockData';
import { formatPrice, getTimeAgo } from '../utils/helpers';
import { useToast } from '../hooks/use-toast';

const PetDetailScreen = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorited, setIsFavorited] = useState(false);

  const pet = mockPets.find(p => p.id === id);

  if (!pet) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Pet not found</p>
      </div>
    );
  }

  const handleCall = () => {
    // TODO: API integration - Get seller phone number
    toast({
      title: 'Calling Seller',
      description: 'Feature will be integrated with backend',
    });
  };

  const handleChat = () => {
    // TODO: API integration - Navigate to chat
    navigate(`/chat/${pet.seller.id}`);
  };

  const handleShare = () => {
    toast({
      title: 'Share Link Copied',
      description: 'Pet listing link copied to clipboard',
    });
  };

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="flex items-center justify-between px-4 py-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
            className="rounded-full"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleShare}
              className="rounded-full"
            >
              <Share2 className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsFavorited(!isFavorited)}
              className={`rounded-full ${
                isFavorited ? 'text-red-500' : ''
              }`}
            >
              <Heart className={`w-5 h-5 ${isFavorited ? 'fill-current' : ''}`} />
            </Button>
          </div>
        </div>
      </div>

      {/* Image Carousel */}
      <div className="relative aspect-[4/3] bg-gray-100">
        <img
          src={pet.images[currentImageIndex]}
          alt={pet.name}
          className="w-full h-full object-cover"
        />
        
        {/* Image Indicators */}
        {pet.images.length > 1 && (
          <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
            {pet.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  index === currentImageIndex
                    ? 'bg-white w-6'
                    : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          {pet.featured && (
            <Badge className="bg-orange-500 text-white border-0">
              Featured
            </Badge>
          )}
          {pet.certified && (
            <Badge className="bg-emerald-600 text-white border-0">
              Certified
            </Badge>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-5 space-y-6">
        {/* Title & Price */}
        <div>
          <div className="flex items-start justify-between mb-2">
            <h1 className="text-2xl font-bold text-gray-900 flex-1">{pet.name}</h1>
            {pet.seller.verified && (
              <BadgeCheck className="w-6 h-6 text-emerald-600 flex-shrink-0 ml-2" />
            )}
          </div>
          <p className="text-3xl font-bold text-emerald-600 mb-3">
            {formatPrice(pet.price)}
          </p>
          <div className="flex items-center text-gray-600 text-sm">
            <MapPin className="w-4 h-4 mr-1" />
            <span>{pet.location} • {pet.distance}</span>
          </div>
        </div>

        {/* Pet Details */}
        <div className="bg-gray-50 rounded-2xl p-4 space-y-3">
          <h3 className="font-semibold text-gray-900">Pet Details</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-gray-500 mb-1">Breed</p>
              <p className="font-medium text-gray-900">{pet.breed}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Age</p>
              <p className="font-medium text-gray-900">{pet.age}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Gender</p>
              <p className="font-medium text-gray-900">{pet.gender}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Vaccinated</p>
              <p className="font-medium text-gray-900">
                {pet.vaccinated ? '✓ Yes' : '✗ No'}
              </p>
            </div>
          </div>
        </div>

        {/* Description */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
          <p className="text-gray-600 leading-relaxed">{pet.description}</p>
        </div>

        {/* Seller Info */}
        <div className="bg-gradient-to-br from-emerald-50 to-orange-50 rounded-2xl p-4">
          <h3 className="font-semibold text-gray-900 mb-3">Seller Information</h3>
          <div className="flex items-start space-x-3">
            <Avatar className="w-14 h-14">
              <AvatarImage src={pet.seller.avatar} />
              <AvatarFallback>{pet.seller.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <h4 className="font-semibold text-gray-900">{pet.seller.name}</h4>
                {pet.seller.verified && (
                  <BadgeCheck className="w-4 h-4 text-emerald-600" />
                )}
                {pet.seller.premium && (
                  <Badge className="bg-orange-500 text-white text-xs px-2 py-0 border-0">
                    Premium
                  </Badge>
                )}
              </div>
              <div className="flex items-center space-x-3 text-sm text-gray-600">
                <div className="flex items-center">
                  <Star className="w-4 h-4 text-orange-400 fill-current mr-1" />
                  <span>{pet.seller.rating}</span>
                </div>
                <span>•</span>
                <span>{pet.seller.totalSales} sales</span>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Member since {pet.seller.memberSince}
              </p>
            </div>
          </div>
        </div>

        {/* Posted Date */}
        <div className="flex items-center text-sm text-gray-500">
          <Calendar className="w-4 h-4 mr-2" />
          <span>Posted {getTimeAgo(pet.postedDate)}</span>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3 z-10">
        <div className="flex space-x-3 max-w-md mx-auto">
          <Button
            onClick={handleCall}
            variant="outline"
            className="flex-1 h-12 border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-50 rounded-xl font-semibold"
          >
            <Phone className="w-5 h-5 mr-2" />
            Call
          </Button>
          <Button
            onClick={handleChat}
            className="flex-1 h-12 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-semibold"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Chat
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PetDetailScreen;
