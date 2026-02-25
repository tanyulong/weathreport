<template>
  <div class="profile-container">
    <h1>User Profile</h1>

    <div v-if="authStore.user" class="profile-content">
      <div class="profile-header">
        <div class="avatar">
          <span>{{ getInitials(authStore.user.name) }}</span>
        </div>
        <div class="profile-info">
          <h2>{{ authStore.user.name }}</h2>
          <p>{{ authStore.user.email }}</p>
        </div>
      </div>

      <div class="profile-details">
        <div class="detail-item">
          <label>ID:</label>
          <span>{{ authStore.user.id }}</span>
        </div>
        <div class="detail-item">
          <label>Email:</label>
          <span>{{ authStore.user.email }}</span>
        </div>
        <div class="detail-item">
          <label>Name:</label>
          <span>{{ authStore.user.name }}</span>
        </div>
        <div class="detail-item">
          <label>Member Since:</label>
          <span>{{ formatDate(authStore.user.createdAt) }}</span>
        </div>
      </div>

      <div class="profile-actions">
        <button @click="handleLogout" class="btn btn-danger">Logout</button>
      </div>
    </div>

    <div v-else class="loading">
      Loading profile...
    </div>
  </div>
</template>

<script>
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

export default {
  name: 'ProfileView',
  setup() {
    const authStore = useAuthStore()
    const router = useRouter()

    const getInitials = (name) => {
      return name ? name.charAt(0).toUpperCase() : '?'
    }

    const formatDate = (dateString) => {
      if (!dateString) return 'Unknown'
      const date = new Date(dateString)
      return date.toLocaleDateString()
    }

    const handleLogout = () => {
      authStore.logout()
      router.push('/login')
    }

    return {
      authStore,
      getInitials,
      formatDate,
      handleLogout
    }
  }
}
</script>

<style scoped>
.profile-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

.profile-content {
  background: var(--color-background-soft);
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.profile-header {
  display: flex;
  align-items: center;
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--color-border);
}

.avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: var(--color-brand);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  font-weight: bold;
  color: white;
  margin-right: 1.5rem;
}

.profile-info h2 {
  margin: 0 0 0.5rem 0;
  color: var(--color-heading);
}

.profile-info p {
  margin: 0;
  color: var(--color-text-light);
}

.profile-details {
  margin-bottom: 2rem;
}

.detail-item {
  display: flex;
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
}

.detail-item label {
  font-weight: 600;
  width: 120px;
  color: var(--color-text);
}

.detail-item span {
  flex: 1;
  color: var(--color-text-light);
}

.profile-actions {
  display: flex;
  justify-content: flex-end;
}

.btn {
  padding: 0.5rem 1rem;
  border-radius: 4px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: opacity 0.2s;
}

.btn-danger {
  background: #e74c3c;
  color: white;
}

.btn-danger:hover {
  opacity: 0.9;
}

.loading {
  text-align: center;
  padding: 2rem;
  font-size: 1.2rem;
  color: var(--color-text-light);
}
</style>