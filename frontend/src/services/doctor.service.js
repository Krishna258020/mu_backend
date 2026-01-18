// Doctor Service
// Mock implementation - Replace with real API calls

import { mockDoctors } from '../data/doctorsData';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Get all doctors with filters
 * @param {Object} filters - Filter options
 * @returns {Promise<Array>} Array of doctors
 */
export const getDoctors = async (filters = {}) => {
  await delay(600);
  
  // TODO: API integration
  // const response = await axios.get('/api/doctors', { params: filters });
  // return response.data;
  
  // Mock response
  let filteredDoctors = [...mockDoctors];
  
  if (filters.specialization && filters.specialization !== 'all') {
    filteredDoctors = filteredDoctors.filter(doc => 
      doc.specialization.toLowerCase().includes(filters.specialization)
    );
  }
  
  if (filters.search) {
    const searchLower = filters.search.toLowerCase();
    filteredDoctors = filteredDoctors.filter(doc => 
      doc.name.toLowerCase().includes(searchLower) ||
      doc.specialization.toLowerCase().includes(searchLower)
    );
  }
  
  return filteredDoctors;
};

/**
 * Get doctor by ID
 * @param {string} doctorId - Doctor ID
 * @returns {Promise<Object>} Doctor object
 */
export const getDoctorById = async (doctorId) => {
  await delay(400);
  
  // TODO: API integration
  // const response = await axios.get(`/api/doctors/${doctorId}`);
  // return response.data;
  
  // Mock response
  const doctor = mockDoctors.find(d => d.id === doctorId);
  if (!doctor) {
    throw new Error('Doctor not found');
  }
  return doctor;
};

/**
 * Book appointment with doctor
 * @param {string} doctorId - Doctor ID
 * @param {Object} appointmentData - Appointment details
 * @returns {Promise<Object>} Appointment confirmation
 */
export const bookAppointment = async (doctorId, appointmentData) => {
  await delay(800);
  
  // TODO: API integration
  // const response = await axios.post(`/api/doctors/${doctorId}/appointments`, appointmentData);
  // return response.data;
  
  // Mock response
  return {
    id: 'apt_' + Date.now(),
    doctorId: doctorId,
    userId: 'current_user_id',
    date: appointmentData.date,
    time: appointmentData.time,
    petType: appointmentData.petType,
    reason: appointmentData.reason,
    status: 'pending',
    bookedAt: new Date().toISOString()
  };
};

/**
 * Get doctor reviews
 * @param {string} doctorId - Doctor ID
 * @returns {Promise<Array>} Array of reviews
 */
export const getDoctorReviews = async (doctorId) => {
  await delay(500);
  
  // TODO: API integration
  // const response = await axios.get(`/api/doctors/${doctorId}/reviews`);
  // return response.data;
  
  // Mock response
  return [
    {
      id: 'r1',
      userId: 'u1',
      userName: 'Rahul Sharma',
      userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul',
      rating: 5,
      comment: 'Excellent doctor! Very caring and knowledgeable.',
      createdAt: '2024-01-10'
    },
    {
      id: 'r2',
      userId: 'u2',
      userName: 'Priya Singh',
      userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
      rating: 4,
      comment: 'Good experience. Appointment was on time.',
      createdAt: '2024-01-08'
    }
  ];
};

/**
 * Contact doctor (initiate chat)
 * @param {string} doctorId - Doctor ID
 * @param {string} message - Initial message
 * @returns {Promise<Object>} Chat session
 */
export const contactDoctor = async (doctorId, message) => {
  await delay(400);
  
  // TODO: API integration
  // const response = await axios.post(`/api/doctors/${doctorId}/contact`, { message });
  // return response.data;
  
  // Mock response
  return {
    chatId: 'chat_' + Date.now(),
    doctorId: doctorId,
    message: 'Chat initiated successfully'
  };
};
