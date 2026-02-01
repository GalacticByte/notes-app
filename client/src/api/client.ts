import axios from 'axios'

// Read the API base URL from environment variables.
// This is the standard way to handle configuration in Vite projects.
const API_BASE_URL = import.meta.env.VITE_API_URL || '/'

if (!API_BASE_URL) {
  throw new Error('VITE_API_URL is not defined. Please check your .env file.')
}

export const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})
