// src/services/api.js
import axios from 'axios';

const API_KEY = import.meta.env.VITE_API_KEY;

// Using fetch API with Bearer token
export const fetchPlanetsWithFetch = async () => {
  try {
    const response = await fetch('/api/rest/bodies/', {
      headers: {
        'Authorization': `Bearer ${API_KEY}`
      }
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data.bodies;
  } catch (error) {
    console.error('Error fetching planets with fetch:', error);
    throw error;
  }
};

// Using axios with Bearer token
export const fetchPlanetsWithAxios = async () => {
  try {
    const response = await axios.get('/api/rest/bodies/', {
      headers: {
        'Authorization': `Bearer ${API_KEY}`
      }
    });
    return response.data.bodies;
  } catch (error) {
    console.error('Error fetching planets with axios:', error);
    throw error;
  }
};