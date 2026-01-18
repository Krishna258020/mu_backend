import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, MapPin, Star, Phone, MessageSquare, BadgeCheck, Clock, Award } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Card, CardContent } from '../components/ui/card';
import { mockDoctors, doctorSpecializations } from '../data/doctorsData';
import { useToast } from '../hooks/use-toast';

const DoctorScreen = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState('all');

  const filteredDoctors = mockDoctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doctor.specialization.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpec = selectedSpecialization === 'all' || 
                        doctor.specialization.toLowerCase().includes(selectedSpecialization);
    return matchesSearch && matchesSpec;
  });

  const handleCall = (doctor) => {
    window.location.href = `tel:${doctor.phone}`;
  };

  const handleChat = (doctor) => {
    toast({
      title: 'Chat Initiated',
      description: `Starting chat with ${doctor.name}`,
    });
    // TODO: Navigate to chat screen
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 pt-12 pb-6 px-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-white">Veterinary Doctors</h1>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search doctors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-11 h-12 bg-white border-0 rounded-xl shadow-sm"
          />
        </div>
      </div>

      {/* Specialization Tabs */}
      <div className="px-4 py-4 bg-white shadow-sm sticky top-0 z-10">
        <div className="flex space-x-2 overflow-x-auto scrollbar-hide">
          {doctorSpecializations.map(spec => (
            <Badge
              key={spec.id}
              variant={selectedSpecialization === spec.id ? 'default' : 'outline'}
              className={`cursor-pointer px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                selectedSpecialization === spec.id
                  ? 'bg-emerald-500 text-white hover:bg-emerald-600 border-0'
                  : 'border-2 border-gray-300 text-gray-700 hover:border-emerald-500'
              }`}
              onClick={() => setSelectedSpecialization(spec.id)}
            >
              {spec.name}
            </Badge>
          ))}
        </div>
      </div>

      {/* Doctors List */}
      <div className="px-4 py-4">
        <p className="text-sm text-gray-600 mb-4">
          {filteredDoctors.length} doctors found
        </p>

        <div className="space-y-4">
          {filteredDoctors.map((doctor, index) => (
            <motion.div
              key={doctor.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="flex space-x-4">
                    {/* Avatar */}
                    <Avatar className="w-20 h-20 flex-shrink-0">
                      <AvatarImage src={doctor.avatar} />
                      <AvatarFallback>{doctor.name.charAt(0)}</AvatarFallback>
                    </Avatar>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <div>
                          <div className="flex items-center space-x-1 mb-1">
                            <h3 className="font-semibold text-gray-900 truncate">
                              {doctor.name}
                            </h3>
                            {doctor.verified && (
                              <BadgeCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                            )}
                          </div>
                          <p className="text-sm text-emerald-600 font-medium">
                            {doctor.specialization}
                          </p>
                        </div>
                      </div>

                      {/* Qualification */}
                      <div className="flex items-center space-x-1 text-xs text-gray-600 mb-2">
                        <Award className="w-3 h-3" />
                        <span>{doctor.qualification}</span>
                      </div>

                      {/* Location */}
                      <div className="flex items-center space-x-1 text-sm text-gray-600 mb-2">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span className="truncate">{doctor.location}</span>
                        <span className="text-emerald-600 font-medium ml-auto flex-shrink-0">
                          {doctor.distance}
                        </span>
                      </div>

                      {/* Rating & Experience */}
                      <div className="flex items-center space-x-4 mb-3">
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-orange-400 fill-current" />
                          <span className="text-sm font-semibold text-gray-900">
                            {doctor.rating}
                          </span>
                          <span className="text-xs text-gray-500">
                            ({doctor.totalReviews})
                          </span>
                        </div>
                        <div className="flex items-center space-x-1 text-sm text-gray-600">
                          <Clock className="w-4 h-4" />
                          <span>{doctor.experience}</span>
                        </div>
                      </div>

                      {/* Consultation Fee */}
                      <div className="mb-3">
                        <span className="text-lg font-bold text-gray-900">
                          ₹{doctor.consultationFee}
                        </span>
                        <span className="text-sm text-gray-500 ml-1">consultation</span>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleCall(doctor)}
                          className="flex-1 border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-50"
                        >
                          <Phone className="w-4 h-4 mr-1" />
                          Call
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => handleChat(doctor)}
                          className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white"
                        >
                          <MessageSquare className="w-4 h-4 mr-1" />
                          Chat
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Services */}
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <div className="flex flex-wrap gap-2">
                      {doctor.services.slice(0, 3).map((service, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-emerald-50 text-emerald-700 px-2 py-1 rounded-full"
                        >
                          {service}
                        </span>
                      ))}
                      {doctor.services.length > 3 && (
                        <span className="text-xs text-gray-500 px-2 py-1">
                          +{doctor.services.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredDoctors.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <p className="text-gray-500">No doctors found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorScreen;
