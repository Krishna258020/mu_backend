// User Service
// Mock implementation - Replace with real API calls

import { mockUsers } from '../data/mockData';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Get user profile by ID
 * @param {string} userId - User ID
 * @returns {Promise<Object>} User object
 */
export const getUserProfile = async (userId) => {
  await delay(500);
  
  // TODO: API integration
  // const response = await axios.get(`/api/users/${userId}`);
  // return response.data;
  
  // Mock response
  const user = mockUsers?.find(u => u.id === userId) || {
    id: userId,
    name: 'Sample User',
    email: 'user@example.com',
    phone: '9876543210',
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userId}`,
    verified: false,
    premium: false,
    role: 'common'
  };
  
  return user;
};

/**
 * Update user profile
 * @param {string} userId - User ID
 * @param {Object} updateData - Data to update
 * @returns {Promise<Object>} Updated user object
 */
export const updateUserProfile = async (userId, updateData) => {
  await delay(800);
  
  // TODO: API integration
  // const response = await axios.put(`/api/users/${userId}`, updateData);
  // return response.data;
  
  // Mock response
  return {
    ...updateData,
    id: userId,
    updatedAt: new Date().toISOString()
  };
};

/**
 * Get user statistics
 * @param {string} userId - User ID
 * @returns {Promise<Object>} User stats
 */
export const getUserStats = async (userId) => {
  await delay(400);
  
  // TODO: API integration
  // const response = await axios.get(`/api/users/${userId}/stats`);
  // return response.data;
  
  // Mock response
  return {
    totalSales: 24,
    activeListing: 3,
    soldItems: 21,
    rating: 4.8,
    totalReviews: 156
  };
};

/**
 * Upload user avatar
 * @param {string} userId - User ID
 * @param {File} file - Image file
 * @returns {Promise<string>} Avatar URL
 */
export const uploadAvatar = async (userId, file) => {
  await delay(1000);
  
  // TODO: API integration
  // const formData = new FormData();
  // formData.append('avatar', file);
  // const response = await axios.post(`/api/users/${userId}/avatar`, formData);
  // return response.data.avatarUrl;
  
  // Mock response - return a placeholder
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${Date.now()}`;
};
