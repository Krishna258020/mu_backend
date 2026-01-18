// Pet Service Provider Service
// Mock implementation - Replace with real API calls

import { mockPetServices } from '../data/petServicesData';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Get all pet service providers with filters
 * @param {Object} filters - Filter options
 * @returns {Promise<Array>} Array of service providers
 */
export const getPetServices = async (filters = {}) => {
  await delay(600);
  
  // TODO: API integration
  // const response = await axios.get('/api/pet-services', { params: filters });
  // return response.data;
  
  // Mock response
  let filteredServices = [...mockPetServices];
  
  if (filters.serviceType && filters.serviceType !== 'all') {
    filteredServices = filteredServices.filter(service => 
      service.serviceType.toLowerCase() === filters.serviceType.toLowerCase()
    );
  }
  
  if (filters.search) {
    const searchLower = filters.search.toLowerCase();
    filteredServices = filteredServices.filter(service => 
      service.providerName.toLowerCase().includes(searchLower) ||
      service.serviceType.toLowerCase().includes(searchLower)
    );
  }
  
  return filteredServices;
};

/**
 * Get service provider by ID
 * @param {string} serviceId - Service provider ID
 * @returns {Promise<Object>} Service provider object
 */
export const getPetServiceById = async (serviceId) => {
  await delay(400);
  
  // TODO: API integration
  // const response = await axios.get(`/api/pet-services/${serviceId}`);
  // return response.data;
  
  // Mock response
  const service = mockPetServices.find(s => s.id === serviceId);
  if (!service) {
    throw new Error('Service provider not found');
  }
  return service;
};

/**
 * Book pet service
 * @param {string} serviceId - Service provider ID
 * @param {Object} bookingData - Booking details
 * @returns {Promise<Object>} Booking confirmation
 */
export const bookPetService = async (serviceId, bookingData) => {
  await delay(800);
  
  // TODO: API integration
  // const response = await axios.post(`/api/pet-services/${serviceId}/bookings`, bookingData);
  // return response.data;
  
  // Mock response
  return {
    id: 'booking_' + Date.now(),
    serviceId: serviceId,
    userId: 'current_user_id',
    date: bookingData.date,
    time: bookingData.time,
    petType: bookingData.petType,
    serviceType: bookingData.serviceType,
    notes: bookingData.notes,
    status: 'pending',
    bookedAt: new Date().toISOString()
  };
};

/**
 * Get service provider reviews
 * @param {string} serviceId - Service provider ID
 * @returns {Promise<Array>} Array of reviews
 */
export const getServiceReviews = async (serviceId) => {
  await delay(500);
  
  // TODO: API integration
  // const response = await axios.get(`/api/pet-services/${serviceId}/reviews`);
  // return response.data;
  
  // Mock response
  return [
    {
      id: 'r1',
      userId: 'u1',
      userName: 'Amit Kumar',
      userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amit',
      rating: 5,
      comment: 'Excellent service! My dog looks amazing after grooming.',
      createdAt: '2024-01-12'
    },
    {
      id: 'r2',
      userId: 'u2',
      userName: 'Sneha Patel',
      userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha',
      rating: 4,
      comment: 'Good service. Staff is friendly and professional.',
      createdAt: '2024-01-10'
    }
  ];
};

/**
 * Contact service provider (initiate chat)
 * @param {string} serviceId - Service provider ID
 * @param {string} message - Initial message
 * @returns {Promise<Object>} Chat session
 */
export const contactServiceProvider = async (serviceId, message) => {
  await delay(400);
  
  // TODO: API integration
  // const response = await axios.post(`/api/pet-services/${serviceId}/contact`, { message });
  // return response.data;
  
  // Mock response
  return {
    chatId: 'chat_' + Date.now(),
    serviceId: serviceId,
    message: 'Chat initiated successfully'
  };
};
