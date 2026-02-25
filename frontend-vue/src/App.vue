<template>
  <header>
    <div class="wrapper">
      <nav>
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About</RouterLink>
        <RouterLink to="/weather">Weather Alert</RouterLink>
        <template v-if="authStore.isAuthenticated">
          <span>Welcome, {{ authStore.user?.email }}!</span>
          <button @click="handleLogout">Logout</button>
        </template>
        <template v-else>
          <RouterLink to="/login">Login</RouterLink>
          <RouterLink to="/register">Register</RouterLink>
        </template>
      </nav>
    </div>
  </header>

  <RouterView />
</template>

<script>
import { RouterLink, RouterView } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

export default {
  name: 'App',
  components: {
    RouterLink,
    RouterView
  },
  setup() {
    const authStore = useAuthStore()

    const handleLogout = () => {
      authStore.logout()
    }

    return {
      authStore,
      handleLogout
    }
  }
}
</script>