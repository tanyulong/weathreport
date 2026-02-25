import { defineStore } from 'pinia'
import axios from 'axios'

export const useUserStore = defineStore('user', {
  state: () => ({
    users: [],
    currentUser: null,
    loading: false,
    error: null
  }),

  getters: {
    getUserById: (state) => (id) => {
      return state.users.find(user => user.id === id)
    }
  },

  actions: {
    async fetchUsers() {
      try {
        this.loading = true
        this.error = null

        const response = await axios.get('/users')
        this.users = response.data

        return response.data
      } catch (error) {
        console.error('Error fetching users:', error)
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },

    async fetchUserById(id) {
      try {
        this.loading = true
        this.error = null

        const response = await axios.get(`/users/${id}`)
        this.currentUser = response.data

        return response.data
      } catch (error) {
        console.error('Error fetching user:', error)
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },

    async fetchUserByEmail(email) {
      try {
        this.loading = true
        this.error = null

        const response = await axios.get(`/users/email/${email}`)
        this.currentUser = response.data

        return response.data
      } catch (error) {
        console.error('Error fetching user by email:', error)
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },

    async createUser(userData) {
      try {
        this.loading = true
        this.error = null

        const response = await axios.post('/users', userData)

        // 添加新用户到本地列表
        this.users.push(response.data)

        return response.data
      } catch (error) {
        console.error('Error creating user:', error)
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },

    async updateUser(id, userData) {
      try {
        this.loading = true
        this.error = null

        const response = await axios.put(`/users/${id}`, userData)

        // 更新本地列表中的用户
        const index = this.users.findIndex(user => user.id === id)
        if (index !== -1) {
          this.users[index] = response.data
        }

        // 如果正在编辑当前用户，则更新currentUser
        if (this.currentUser && this.currentUser.id === id) {
          this.currentUser = response.data
        }

        return response.data
      } catch (error) {
        console.error('Error updating user:', error)
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },

    async deleteUser(id) {
      try {
        this.loading = true
        this.error = null

        await axios.delete(`/users/${id}`)

        // 从本地列表中删除用户
        this.users = this.users.filter(user => user.id !== id)

        // 如果删除的是当前用户，则清空currentUser
        if (this.currentUser && this.currentUser.id === id) {
          this.currentUser = null
        }
      } catch (error) {
        console.error('Error deleting user:', error)
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    }
  }
})