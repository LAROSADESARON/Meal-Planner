<!-- src/views/SearchView.vue -->

<template>
  <section class="space-y-4">
    <h1 class="text-3xl font-bold">
      Buscar recetas
    </h1>

    <p class="text-gray-300">
      Escribe el nombre de una receta (por ejemplo: "chicken", "pasta", "salad") y obtendrás resultados con imagen desde la API de TheMealDB.
    </p>

    <!-- Input de búsqueda -->
    <div class="flex gap-2">
      <input
        v-model="searchTerm"
        type="text"
        placeholder="Buscar receta..."
        class="flex-1 px-3 py-2 rounded bg-gray-800 text-white border border-gray-700 focus:outline-none"
      />
      <button
        class="bg-yellow-400 text-gray-900 font-semibold px-4 py-2 rounded hover:bg-yellow-300 transition"
        @click="fetchRecipes"
      >
        Buscar
      </button>
    </div>

    <!-- Mensaje si no hay resultados -->
    <p v-if="recipes.length === 0 && hasSearched" class="text-gray-400">
      No se encontraron recetas para "{{ searchTerm }}".
    </p>

    <!-- Grid de resultados -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <RecipeCard
        v-for="meal in recipes"
        :key="meal.id"
        :meal="meal"
      />
    </div>
  </section>
</template>

<script>
import RecipeCard from '../components/RecipeCard.vue';

export default {
  name: 'SearchView',
  components: {
    RecipeCard
  },

  data() {
    return {
      searchTerm: '',
      recipes: [],
      hasSearched: false
    };
  },

  methods: {
    async fetchRecipes() {
      this.hasSearched = true;

      if (!this.searchTerm.trim()) {
        this.recipes = [];
        return;
      }

      try {
        const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${this.searchTerm}`;
        const response = await fetch(url);
        const data = await response.json();

        // Transformamos los datos de la API al formato que usa RecipeCard
        this.recipes = (data.meals || []).map((meal) => ({
          id: meal.idMeal,
          name: meal.strMeal,
          image: meal.strMealThumb,
          area: meal.strArea,
          category: meal.strCategory
        }));
      } catch (error) {
        console.error('Error al obtener recetas:', error);
        this.recipes = [];
      }
    }
  }
};
</script>