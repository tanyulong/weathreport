import { defineStore } from 'pinia'
import axios from 'axios'

// 设置 axios 默认值
axios.defaults.baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: localStorage.getItem('token') || null,
    loading: false
  }),

  getters: {
    isAuthenticated: (state) => !!state.token && !!state.user
  },

  actions: {
    async register(email, name, password) {
      try {
        this.loading = true

        const response = await axios.post('/auth/register', {
          email,
          name,
          password
        })

        // 登录新注册的用户
        this.user = response.data
        // 在实际应用中，这里可能需要获取token
        // this.token = response.data.token
        // localStorage.setItem('token', this.token)

        return response.data
      } catch (error) {
        console.error('Registration error:', error)
        throw error.response?.data?.message || error.message || 'Registration failed'
      } finally {
        this.loading = false
      }
    },

    async login(email, password) {
      try {
        this.loading = true

        const response = await axios.post('/auth/login', {
          email,
          password
        }, {
          params: {
            email,
            password
          }
        })

        this.user = response.data.user || { email } // 简化处理
        // 实际实现中应该处理token
        // this.token = response.headers['authorization']?.replace('Bearer ', '')
        // localStorage.setItem('token', this.token)

        return response.data
      } catch (error) {
        console.error('Login error:', error)
        throw error.response?.data?.message || error.message || 'Login failed'
      } finally {
        this.loading = false
      }
    },

    async fetchUser() {
      if (!this.token) {
        throw new Error('No token available')
      }

      try {
        // 在真实场景中会调用获取用户信息的API
        // const response = await axios.get('/users/profile', {
        //   headers: { Authorization: `Bearer ${this.token}` }
        // })
        // this.user = response.data
      } catch (error) {
        console.error('Failed to fetch user:', error)
        this.logout()
        throw error
      }
    },

    logout() {
      this.user = null
      this.token = null
      localStorage.removeItem('token')
    }
  }
})