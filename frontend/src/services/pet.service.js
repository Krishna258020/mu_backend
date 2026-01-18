// Pet Service
// Mock implementation - Replace with real API calls

import { mockPets } from '../data/mockData';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Get all pets with filters
 * @param {Object} filters - Filter options
 * @returns {Promise<Array>} Array of pets
 */
export const getPets = async (filters = {}) => {
  await delay(600);
  
  // TODO: API integration
  // const response = await axios.get('/api/pets', { params: filters });
  // return response.data;
  
  // Mock response with filters
  let filteredPets = [...mockPets];
  
  if (filters.category && filters.category !== 'all') {
    filteredPets = filteredPets.filter(pet => pet.category === filters.category);
  }
  
  if (filters.search) {
    const searchLower = filters.search.toLowerCase();
    filteredPets = filteredPets.filter(pet => 
      pet.name.toLowerCase().includes(searchLower) ||
      pet.breed.toLowerCase().includes(searchLower)
    );
  }
  
  return filteredPets;
};

/**
 * Get pet by ID
 * @param {string} petId - Pet ID
 * @returns {Promise<Object>} Pet object
 */
export const getPetById = async (petId) => {
  await delay(400);
  
  // TODO: API integration
  // const response = await axios.get(`/api/pets/${petId}`);
  // return response.data;
  
  // Mock response
  const pet = mockPets.find(p => p.id === petId);
  if (!pet) {
    throw new Error('Pet not found');
  }
  return pet;
};

/**
 * Create new pet listing
 * @param {Object} petData - Pet data
 * @returns {Promise<Object>} Created pet object
 */
export const createPet = async (petData) => {
  await delay(1000);
  
  // TODO: API integration
  // const response = await axios.post('/api/pets', petData);
  // return response.data;
  
  // Mock response
  return {
    id: 'pet_' + Date.now(),
    ...petData,
    postedDate: new Date().toISOString(),
    views: 0,
    favorites: 0
  };
};

/**
 * Update pet listing
 * @param {string} petId - Pet ID
 * @param {Object} updateData - Data to update
 * @returns {Promise<Object>} Updated pet object
 */
export const updatePet = async (petId, updateData) => {
  await delay(800);
  
  // TODO: API integration
  // const response = await axios.put(`/api/pets/${petId}`, updateData);
  // return response.data;
  
  // Mock response
  return {
    id: petId,
    ...updateData,
    updatedAt: new Date().toISOString()
  };
};

/**
 * Delete pet listing
 * @param {string} petId - Pet ID
 * @returns {Promise<void>}
 */
export const deletePet = async (petId) => {
  await delay(500);
  
  // TODO: API integration
  // await axios.delete(`/api/pets/${petId}`);
  
  return { success: true, message: 'Pet deleted successfully' };
};

/**
 * Toggle favorite status
 * @param {string} petId - Pet ID
 * @returns {Promise<boolean>} New favorite status
 */
export const toggleFavorite = async (petId) => {
  await delay(300);
  
  // TODO: API integration
  // const response = await axios.post(`/api/pets/${petId}/favorite`);
  // return response.data.isFavorited;
  
  // Mock response - toggle from localStorage
  const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
  const index = favorites.indexOf(petId);
  
  if (index > -1) {
    favorites.splice(index, 1);
  } else {
    favorites.push(petId);
  }
  
  localStorage.setItem('favorites', JSON.stringify(favorites));
  return index === -1;
};

/**
 * Get user's favorited pets
 * @returns {Promise<Array>} Array of favorited pets
 */
export const getFavoritedPets = async () => {
  await delay(500);
  
  // TODO: API integration
  // const response = await axios.get('/api/pets/favorites');
  // return response.data;
  
  // Mock response
  const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
  return mockPets.filter(pet => favorites.includes(pet.id));
};
