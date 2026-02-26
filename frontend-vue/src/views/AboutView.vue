<template>
  <div class="about">
    <h1>About CodeBuddy</h1>

    <section class="content-section">
      <h2>Our Mission</h2>
      <p>CodeBuddy is designed to enhance developer productivity by providing an integrated platform for coding, collaboration, and learning. Our mission is to make coding more accessible and enjoyable for everyone.</p>
    </section>

    <section class="content-section">
      <h2>Technology Stack</h2>
      <ul>
        <li><strong>Frontend:</strong> Vue 3 with Composition API</li>
        <li><strong>State Management:</strong> Pinia</li>
        <li><strong>Routing:</strong> Vue Router</li>
        <li><strong>Backend:</strong> Java Spring Boot API</li>
        <li><strong>Database:</strong> PostgreSQL</li>
        <li><strong>Authentication:</strong> Supabase</li>
      </ul>
    </section>

    <section class="content-section">
      <h2>Features</h2>
      <ul>
        <li>Real-time code collaboration</li>
        <li>Intelligent code suggestions</li>
        <li>Integrated debugging tools</li>
        <li>Version control integration</li>
        <li>Project management capabilities</li>
      </ul>
    </section>

    <section class="content-section">
      <h2>Contact Us</h2>
      <p>If you have any questions or feedback, feel free to reach out to our team.</p>
    </section>
  </div>
</template>

<script>
export default {
  name: 'AboutView'
}
</script>

<style scoped>
.about {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

.content-section {
  margin-bottom: 2.5rem;
}

.content-section h2 {
  color: var(--color-heading);
  margin-bottom: 1rem;
}

.content-section ul {
  padding-left: 1.5rem;
}

.content-section li {
  margin-bottom: 0.5rem;
}

.content-section p {
  line-height: 1.6;
}
</style>