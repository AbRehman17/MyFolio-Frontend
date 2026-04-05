import Cookies from 'js-cookie'
import api from './api'

export const login = async (password: string) => {
  const { data } = await api.post('/api/auth/login', { password })
  Cookies.set('admin_token', data.token, { expires: 7 })
  localStorage.setItem('admin_token', data.token)
  return data.token
}

export const logout = () => {
  Cookies.remove('admin_token')
  localStorage.removeItem('admin_token')
  window.location.href = '/login'
}

export const isLoggedIn = () => {
  return !!Cookies.get('admin_token')
}
