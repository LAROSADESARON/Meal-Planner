<!-- src/components/RecipeCard.vue -->

<template>
  <!-- 
    CONTENEDOR PRINCIPAL DE LA TARJETA
    - Tiene borde dinámico según si es favorito o no
    - Tiene animación al pasar el ratón (hover)
    - Tiene sombra y movimiento
  -->
  <div
    class="rounded-xl shadow-lg overflow-hidden transition-all duration-300 transform hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl"
    :class="isFav ? 'border-4 border-red-500' : 'border border-gray-700'"
  >

    <!-- IMAGEN DE LA RECETA -->
    <div class="relative">
      <img
        :src="meal.image"
        :alt="meal.name"
        class="w-full h-40 object-cover"
      />

      <!-- 
        BOTÓN DEL CORAZÓN (FAVORITO)
        - Cambia según isFav (true/false)
        - Tiene animación hover
      -->
      <button
        @click="toggleFavorite"
        class="absolute top-2 right-2 text-3xl transition transform hover:scale-125"
      >
        <!-- Corazón lleno si es favorito -->
        <span v-if="isFav" class="text-red-500">❤️</span>

        <!-- Corazón vacío si NO es favorito -->
        <span v-else class="text-white">🤍</span>
      </button>
    </div>

    <!-- CONTENIDO DE LA TARJETA -->
    <div class="p-4 flex flex-col gap-2">
      <h3 class="text-xl font-semibold">{{ meal.name }}</h3>

      <p class="text-gray-300 text-sm">
        {{ meal.area }} · {{ meal.category }}
      </p>

      <!-- BOTONES DE ACCIÓN -->
      <div class="flex flex-wrap gap-2 mt-2">

        <!-- Ver receta -->
        <router-link
          :to="`/recipe/${meal.id}/info`"
          class="bg-blue-500 text-white text-sm px-3 py-1 rounded hover:bg-blue-400 transition"
        >
          Ver receta
        </router-link>

        <!-- Selector de día -->
        <select
          v-model="selectedDay"
          class="bg-gray-900 text-white text-sm px-2 py-1 rounded border border-gray-700"
        >
          <option disabled value="">Día...</option>
          <option value="monday">Lunes</option>
          <option value="tuesday">Martes</option>
          <option value="wednesday">Miércoles</option>
          <option value="thursday">Jueves</option>
          <option value="friday">Viernes</option>
          <option value="saturday">Sábado</option>
          <option value="sunday">Domingo</option>
        </select>

        <!-- Asignar al planner -->
        <button
          class="bg-green-500 text-white text-sm px-3 py-1 rounded hover:bg-green-400 transition"
          @click="assignToPlanner"
        >
          Asignar al día
        </button>

      </div>
    </div>
  </div>
</template>

<script>
import { useFavoritesStore } from '../stores/favorites';
import { usePlannerStore } from '../stores/planner';

export default {
  name: 'RecipeCard',

  // Recibimos la receta como prop
  props: {
    meal: { type: Object, required: true }
  },

  data() {
    return {
      selectedDay: ''
    };
  },

  setup() {
    const favoritesStore = useFavoritesStore();
    const plannerStore = usePlannerStore();

    return { favoritesStore, plannerStore };
  },

  computed: {
    // Saber si esta receta está en favoritos
    isFav() {
      return this.favoritesStore.isFavorite(this.meal.id);
    }
  },

  methods: {
    // Alternar favorito
    toggleFavorite() {
      this.favoritesStore.toggleFavorite(this.meal);
    },

    // Asignar receta al planner
    assignToPlanner() {
      if (!this.selectedDay) return;
      this.plannerStore.assignMeal(this.selectedDay, this.meal);
    }
  }
};
</script>