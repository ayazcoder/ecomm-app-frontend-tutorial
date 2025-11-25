import axios from 'axios'
import { jwtDecode } from 'jwt-decode'

// Basic axios instance with token attach + simple expiration handling
const axiosInstance = axios.create({
  baseURL: "http://localhost:5555/",
  headers: {
    Accept: 'application/json, text/plain, */*',
  },
})

    const token = localStorage.getItem('token')


let isSessionExpired = false

const publicRoutes = ['/', '/laptops', '/mobiles', '/watches', '/auth']

const checkTokenExpiration = (token) => {
  if (!token) return false
  try {
    const decoded = jwtDecode(token)
    console.log('decoded', decoded)
    const now = Date.now() / 1000
    return decoded.exp < now
  } catch (err) {
    return false
  }
}
console.log(';checkTokenExpiration', checkTokenExpiration(token))

axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')

    // don't attach token for explicitly public API routes
    const isPublic = config.url && publicRoutes.some(p => config.url.includes(p))

    if (token && !isPublic) {
      if (checkTokenExpiration(token)) {
        isSessionExpired = true
        ShowErrorToast && alert('Session expired. Please log in again.')
        localStorage.removeItem('token')
        localStorage.removeItem('email')
        window.location.href = '/auth'
        return Promise.reject(new axios.Cancel('Session expired'))
      }

      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => Promise.reject(error)
)

axiosInstance.interceptors.response.use(
  (res) => res,
  (error) => {
    const status = error?.response?.status
    // if 401 and not already handled, clear and redirect
    if (status === 401 && !isSessionExpired) {
      isSessionExpired = true
      ShowErrorToast && ShowErrorToast('Session expired. Please log in again.')
      localStorage.removeItem('token')
      localStorage.removeItem('email')
      window.location.href = '/auth'
    }

    return Promise.reject(error)
  }
)

export default axiosInstance
