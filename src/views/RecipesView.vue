<!-- src/views/RecipesView.vue -->

<template>
  <!-- Vista de recetas -->
  <section class="space-y-4">
    <h1 class="text-3xl font-bold">
      Recetas disponibles
    </h1>

    <p class="text-gray-300">
      Haz clic en <span class="font-semibold">"Añadir a favoritos"</span> para guardar las recetas que más te gusten.
    </p>

    <!-- Grid de tarjetas de recetas -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <!-- Recorremos el array de recetas y mostramos una RecipeCard por cada una -->
      <RecipeCard 
        v-for="recipe in recipes"
        :key="recipe.id"
        :recipe="recipe"
      />
    </div>
  </section>
</template>

<script>
// Importamos el componente RecipeCard
import RecipeCard from '../components/RecipeCard.vue';

export default {
  name: 'RecipesView',
  components: {
    RecipeCard
  },

  // Definimos las recetas de ejemplo en data
  data() {
    return {
      // Array de recetas de ejemplo
      recipes: [
        {
          id: 1,
          name: 'Ensalada de quinoa',
          description: 'Quinoa con verduras frescas y aliño ligero.',
          time: 20
        },
        {
          id: 2,
          name: 'Pollo al horno con verduras',
          description: 'Pollo jugoso acompañado de verduras asadas.',
          time: 45
        },
        {
          id: 3,
          name: 'Tostadas de aguacate',
          description: 'Pan integral con aguacate y semillas.',
          time: 10
        }
      ]
    };
  }
};
</script>