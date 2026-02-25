<template>
  <main>
    <div class="hero">
      <h1>Welcome to CodeBuddy</h1>
      <p>Your AI-powered coding companion</p>

      <div v-if="!authStore.isAuthenticated" class="cta-buttons">
        <RouterLink to="/register" class="btn btn-primary">Get Started</RouterLink>
        <RouterLink to="/login" class="btn btn-secondary">Log In</RouterLink>
      </div>

      <div v-else class="dashboard-links">
        <h2>Quick Actions</h2>
        <div class="actions-grid">
          <RouterLink to="/profile" class="action-card">
            <h3>Profile</h3>
            <p>Manage your account</p>
          </RouterLink>
          <RouterLink to="/about" class="action-card">
            <h3>About</h3>
            <p>Learn more about CodeBuddy</p>
          </RouterLink>
        </div>
      </div>
    </div>

    <section class="features">
      <h2>Features</h2>
      <div class="feature-grid">
        <div class="feature-item">
          <h3>AI Assistance</h3>
          <p>Get intelligent code suggestions and explanations</p>
        </div>
        <div class="feature-item">
          <h3>Real-time Collaboration</h3>
          <p>Work together with your team in real-time</p>
        </div>
        <div class="feature-item">
          <h3>Integrated Tools</h3>
          <p>Everything you need in one place</p>
        </div>
      </div>
    </section>
  </main>
</template>

<script>
import { useAuthStore } from '@/stores/auth'

export default {
  name: 'HomeView',
  setup() {
    const authStore = useAuthStore()

    return {
      authStore
    }
  }
}
</script>

<style scoped>
.hero {
  text-align: center;
  padding: 2rem 1rem;
}

.hero h1 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: var(--color-heading);
}

.hero p {
  font-size: 1.2rem;
  color: var(--color-text);
  margin-bottom: 2rem;
}

.cta-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 2rem;
}

.dashboard-links h2 {
  margin-bottom: 1.5rem;
}

.actions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  max-width: 800px;
  margin: 0 auto;
}

.action-card {
  background: var(--color-background-soft);
  border-radius: 8px;
  padding: 1.5rem;
  text-decoration: none;
  color: inherit;
  transition: transform 0.2s, box-shadow 0.2s;
}

.action-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.features {
  padding: 3rem 1rem;
  max-width: 1200px;
  margin: 0 auto;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
}

.feature-item {
  text-align: center;
  padding: 1.5rem;
}

.btn {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  text-decoration: none;
  font-weight: 600;
  transition: opacity 0.2s;
}

.btn-primary {
  background: var(--color-brand);
  color: white;
}

.btn-primary:hover {
  opacity: 0.9;
}

.btn-secondary {
  background: transparent;
  color: var(--color-brand);
  border: 2px solid var(--color-brand);
}

.btn-secondary:hover {
  background: var(--color-brand);
  color: white;
}
</style>