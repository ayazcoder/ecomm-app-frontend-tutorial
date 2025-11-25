import axiosInstance from './axiosInstance'

// Auth endpoints
export const auth = {
  login: async (email, password) => {
    const res = await axiosInstance.post('/auth/login', { email, password })
    return res.data
  },
  signup: async (email, password, name, phone) => {
    const res = await axiosInstance.post('/auth/signup', { email, password, name, phone })
    return res.data
  },
  logout: async () => {
    localStorage.removeItem('token')
    localStorage.removeItem('email')
  },
}

export default { auth }
