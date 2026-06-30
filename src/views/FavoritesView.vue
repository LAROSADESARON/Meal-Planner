<!-- src/views/FavoritesView.vue -->

<template>
  <section class="space-y-4">
    <h1 class="text-3xl font-bold">Mis recetas favoritas</h1>

    <p class="text-gray-300">
      Aquí puedes ver tus recetas favoritas, acceder a ellas o asignarlas al planner semanal.
    </p>

    <p class="text-gray-400 text-sm">
      Total favoritos: <span class="font-semibold">{{ favoritesCount }}</span>
    </p>

    <p v-if="favoriteRecipes.length === 0" class="text-gray-400">
      No tienes recetas favoritas todavía.
    </p>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <RecipeCard
        v-for="meal in favoriteRecipes"
        :key="meal.id"
        :meal="meal"
      />
    </div>
  </section>
</template>

<script>
import RecipeCard from '../components/RecipeCard.vue';
import { useFavoritesStore } from '../stores/favorites';

export default {
  name: 'FavoritesView',
  components: { RecipeCard },

  setup() {
    const favoritesStore = useFavoritesStore();

    return {
      favoriteRecipes: favoritesStore.favoriteRecipes,
      favoritesCount: favoritesStore.favoritesCount
    };
  }
};
</script>