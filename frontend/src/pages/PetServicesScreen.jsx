import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, MapPin, Star, Phone, MessageSquare, BadgeCheck, Home } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';
import { mockPetServices, serviceTypes } from '../data/petServicesData';
import { useToast } from '../hooks/use-toast';

const PetServicesScreen = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');

  const filteredServices = mockPetServices.filter(service => {
    const matchesSearch = service.providerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          service.serviceType.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || 
                        service.serviceType.toLowerCase() === selectedType.toLowerCase();
    return matchesSearch && matchesType;
  });

  const handleCall = (service) => {
    window.location.href = `tel:${service.phone}`;
  };

  const handleChat = (service) => {
    toast({
      title: 'Chat Initiated',
      description: `Starting chat with ${service.providerName}`,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-orange-500 to-orange-600 pt-12 pb-6 px-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-white">Pet Services</h1>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search services..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-11 h-12 bg-white border-0 rounded-xl shadow-sm"
          />
        </div>
      </div>

      {/* Service Type Tabs */}
      <div className="px-4 py-4 bg-white shadow-sm sticky top-0 z-10">
        <div className="flex space-x-2 overflow-x-auto scrollbar-hide">
          {serviceTypes.map(type => (
            <Badge
              key={type.id}
              variant={selectedType === type.id ? 'default' : 'outline'}
              className={`cursor-pointer px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                selectedType === type.id
                  ? 'bg-orange-500 text-white hover:bg-orange-600 border-0'
                  : 'border-2 border-gray-300 text-gray-700 hover:border-orange-500'
              }`}
              onClick={() => setSelectedType(type.id)}
            >
              {type.name}
            </Badge>
          ))}
        </div>
      </div>

      {/* Services List */}
      <div className="px-4 py-4">
        <p className="text-sm text-gray-600 mb-4">
          {filteredServices.length} services found
        </p>

        <div className="space-y-4">
          {filteredServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  {/* Images */}
                  {service.images && service.images.length > 0 && (
                    <div className="grid grid-cols-2 gap-1 h-40">
                      {service.images.slice(0, 2).map((img, idx) => (
                        <img
                          key={idx}
                          src={img}
                          alt={service.providerName}
                          className="w-full h-full object-cover"
                        />
                      ))}
                    </div>
                  )}

                  <div className="p-4">
                    {/* Provider Info */}
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center space-x-1 mb-1">
                          <h3 className="font-semibold text-gray-900">
                            {service.providerName}
                          </h3>
                          {service.verified && (
                            <BadgeCheck className="w-4 h-4 text-orange-600 flex-shrink-0" />
                          )}
                        </div>
                        <p className="text-sm text-orange-600 font-medium">
                          {service.serviceType}
                        </p>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {service.description}
                    </p>

                    {/* Location */}
                    <div className="flex items-center space-x-1 text-sm text-gray-600 mb-2">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span className="truncate">{service.location}</span>
                      <span className="text-orange-600 font-medium ml-auto flex-shrink-0">
                        {service.distance}
                      </span>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center space-x-4 mb-3">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-orange-400 fill-current" />
                        <span className="text-sm font-semibold text-gray-900">
                          {service.rating}
                        </span>
                        <span className="text-xs text-gray-500">
                          ({service.totalReviews})
                        </span>
                      </div>
                      {service.homeService && (
                        <div className="flex items-center space-x-1 text-sm text-gray-600">
                          <Home className="w-4 h-4" />
                          <span>Home Service</span>
                        </div>
                      )}
                    </div>

                    {/* Price Range */}
                    <div className="mb-3">
                      <span className="text-lg font-bold text-gray-900">
                        {service.priceRange}
                      </span>
                    </div>

                    {/* Services */}
                    <div className="mb-3">
                      <div className="flex flex-wrap gap-2">
                        {service.services.slice(0, 3).map((svc, idx) => (
                          <span
                            key={idx}
                            className="text-xs bg-orange-50 text-orange-700 px-2 py-1 rounded-full"
                          >
                            {svc}
                          </span>
                        ))}
                        {service.services.length > 3 && (
                          <span className="text-xs text-gray-500 px-2 py-1">
                            +{service.services.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleCall(service)}
                        className="flex-1 border-2 border-orange-500 text-orange-600 hover:bg-orange-50"
                      >
                        <Phone className="w-4 h-4 mr-1" />
                        Call
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleChat(service)}
                        className="flex-1 bg-orange-500 hover:bg-orange-600 text-white"
                      >
                        <MessageSquare className="w-4 h-4 mr-1" />
                        Chat
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <p className="text-gray-500">No services found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PetServicesScreen;
