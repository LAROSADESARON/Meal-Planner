<template>
  <section class="space-y-4">
    <h1 class="text-3xl font-bold">
      {{ meal?.strMeal || 'Cargando receta...' }}
    </h1>

    <img
      v-if="meal"
      :src="meal.strMealThumb"
      :alt="meal.strMeal"
      class="w-full max-w-xl rounded shadow-md"
    />

    <nav class="flex gap-4 mt-4">
      <router-link
        :to="`/recipe/${id}/info`"
        class="text-sm px-3 py-1 rounded bg-gray-800 hover:bg-gray-700 transition"
      >
        Info
      </router-link>

      <router-link
        :to="`/recipe/${id}/ingredients`"
        class="text-sm px-3 py-1 rounded bg-gray-800 hover:bg-gray-700 transition"
      >
        Ingredientes
      </router-link>

      <router-link
        :to="`/recipe/${id}/instructions`"
        class="text-sm px-3 py-1 rounded bg-gray-800 hover:bg-gray-700 transition"
      >
        Instrucciones
      </router-link>
    </nav>

    <router-view :meal="meal" />
  </section>
</template>

<script>
export default {
  name: 'RecipeLayout',

  data() {
    return {
      meal: null
    };
  },

  computed: {
    id() {
      return this.$route.params.id;
    }
  },

  async created() {
    await this.fetchMeal();
  },

  methods: {
    async fetchMeal() {
      try {
        const url = `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${this.id}`;
        const response = await fetch(url);
        const data = await response.json();
        this.meal = data.meals ? data.meals[0] : null;
      } catch (error) {
        console.error('Error al obtener la receta:', error);
        this.meal = null;
      }
    }
  }
};
</script>