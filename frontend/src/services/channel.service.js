// Channel/Reels Service
// Mock implementation - Replace with real API calls

import { mockChannels } from '../data/channelsData';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Get all channels/reels
 * @param {Object} filters - Filter options
 * @returns {Promise<Array>} Array of channels
 */
export const getChannels = async (filters = {}) => {
  await delay(600);
  
  // TODO: API integration
  // const response = await axios.get('/api/channels', { params: filters });
  // return response.data;
  
  // Mock response
  let filteredChannels = [...mockChannels];
  
  if (filters.category && filters.category !== 'all') {
    filteredChannels = filteredChannels.filter(ch => ch.category === filters.category);
  }
  
  return filteredChannels;
};

/**
 * Get channel by ID
 * @param {string} channelId - Channel ID
 * @returns {Promise<Object>} Channel object
 */
export const getChannelById = async (channelId) => {
  await delay(400);
  
  // TODO: API integration
  // const response = await axios.get(`/api/channels/${channelId}`);
  // return response.data;
  
  // Mock response
  const channel = mockChannels.find(ch => ch.id === channelId);
  if (!channel) {
    throw new Error('Channel not found');
  }
  return channel;
};

/**
 * Create new channel/reel
 * @param {Object} channelData - Channel data including video
 * @returns {Promise<Object>} Created channel object
 */
export const createChannel = async (channelData) => {
  await delay(1500);
  
  // TODO: API integration
  // const formData = new FormData();
  // formData.append('video', channelData.video);
  // formData.append('caption', channelData.caption);
  // const response = await axios.post('/api/channels', formData);
  // return response.data;
  
  // Mock response
  return {
    id: 'ch_' + Date.now(),
    userId: 'current_user_id',
    userName: 'Current User',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=CurrentUser',
    verified: false,
    videoUrl: 'mock_video_url',
    thumbnailUrl: 'mock_thumbnail_url',
    caption: channelData.caption,
    likes: 0,
    comments: 0,
    shares: 0,
    postedDate: new Date().toISOString(),
    category: channelData.category || 'dogs'
  };
};

/**
 * Toggle like on channel
 * @param {string} channelId - Channel ID
 * @returns {Promise<boolean>} New like status
 */
export const toggleLike = async (channelId) => {
  await delay(300);
  
  // TODO: API integration
  // const response = await axios.post(`/api/channels/${channelId}/like`);
  // return response.data.isLiked;
  
  // Mock response
  const likes = JSON.parse(localStorage.getItem('channelLikes') || '[]');
  const index = likes.indexOf(channelId);
  
  if (index > -1) {
    likes.splice(index, 1);
  } else {
    likes.push(channelId);
  }
  
  localStorage.setItem('channelLikes', JSON.stringify(likes));
  return index === -1;
};

/**
 * Get comments for a channel
 * @param {string} channelId - Channel ID
 * @returns {Promise<Array>} Array of comments
 */
export const getComments = async (channelId) => {
  await delay(500);
  
  // TODO: API integration
  // const response = await axios.get(`/api/channels/${channelId}/comments`);
  // return response.data;
  
  // Mock response
  return [
    {
      id: 'c1',
      userId: 'u1',
      userName: 'John Doe',
      userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
      comment: 'So cute! 😍',
      createdAt: new Date().toISOString()
    },
    {
      id: 'c2',
      userId: 'u2',
      userName: 'Jane Smith',
      userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jane',
      comment: 'Amazing! Where did you get this pet?',
      createdAt: new Date().toISOString()
    }
  ];
};

/**
 * Add comment to channel
 * @param {string} channelId - Channel ID
 * @param {string} comment - Comment text
 * @returns {Promise<Object>} Created comment
 */
export const addComment = async (channelId, comment) => {
  await delay(400);
  
  // TODO: API integration
  // const response = await axios.post(`/api/channels/${channelId}/comments`, { comment });
  // return response.data;
  
  // Mock response
  return {
    id: 'c_' + Date.now(),
    userId: 'current_user_id',
    userName: 'Current User',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=CurrentUser',
    comment: comment,
    createdAt: new Date().toISOString()
  };
};

/**
 * Share channel
 * @param {string} channelId - Channel ID
 * @returns {Promise<void>}
 */
export const shareChannel = async (channelId) => {
  await delay(300);
  
  // TODO: API integration
  // await axios.post(`/api/channels/${channelId}/share`);
  
  return { success: true, shareUrl: `https://mukshi.app/channel/${channelId}` };
};

/**
 * Get user's channels
 * @param {string} userId - User ID
 * @returns {Promise<Array>} Array of user's channels
 */
export const getUserChannels = async (userId) => {
  await delay(500);
  
  // TODO: API integration
  // const response = await axios.get(`/api/users/${userId}/channels`);
  // return response.data;
  
  // Mock response
  return mockChannels.filter(ch => ch.userId === userId);
};
