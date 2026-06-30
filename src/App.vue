<!-- src/App.vue -->

<template>
  <div class="min-h-screen bg-gray-900 text-white">
    <!-- Navbar siempre visible -->
    <Navbar />

    <!-- Contenedor de vistas -->
    <main class="max-w-6xl mx-auto px-4 py-8">
      <router-view />
    </main>
  </div>
</template>

<script>
import Navbar from './components/Navbar.vue';

export default {
  name: 'App',
  components: {
    Navbar
  }
};
</script>