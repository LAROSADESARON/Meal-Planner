<!-- src/views/PlannerView.vue -->

<template>
  <section class="space-y-4">
    <h1 class="text-3xl font-bold">
      Planner semanal
    </h1>

    <p class="text-gray-300">
      Asigna recetas a cada día de la semana. Puedes hacerlo desde <span class="font-semibold">Buscar recetas</span> o desde <span class="font-semibold">Favoritos</span>.
    </p>

    <p class="text-gray-300">
      Días planificados: <span class="font-semibold">{{ plannedDays }}</span>
    </p>

    <p class="text-gray-400 text-sm">
      Días vacíos: 
      <span v-if="emptyDays.length === 0">Ninguno 🎉</span>
      <span v-else>{{ emptyDays.join(', ') }}</span>
    </p>

    <button
      class="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-400 transition"
      @click="clearPlanner"
    >
      Resetear planner
    </button>

    <!-- Grid de los 7 días -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
      <div
        v-for="(meal, day) in planner"
        :key="day"
        class="bg-gray-800 rounded-lg p-4 flex flex-col gap-2"
      >
        <h2 class="text-xl font-semibold capitalize">
          {{ day }}
        </h2>

        <p v-if="meal === null" class="text-gray-400 text-sm">
          No hay receta asignada.
        </p>

        <div v-else class="flex flex-col gap-2">
          <img
            :src="meal.image"
            :alt="meal.name"
            class="w-full h-32 object-cover rounded"
          />

          <p class="text-gray-200 font-semibold">
            {{ meal.name }}
          </p>

          <p class="text-gray-400 text-xs">
            {{ meal.area }} · {{ meal.category }}
          </p>

          <router-link
            :to="`/recipe/${meal.id}/info`"
            class="bg-blue-500 text-white text-sm px-3 py-1 rounded hover:bg-blue-400 transition text-center"
          >
            Ver receta
          </router-link>

          <button
            class="bg-red-500 text-white text-sm px-3 py-1 rounded hover:bg-red-400 transition"
            @click="removeMeal(day)"
          >
            Eliminar del día
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { usePlannerStore } from '../stores/planner';

export default {
  name: 'PlannerView',

  setup() {
    const plannerStore = usePlannerStore();

    return {
      planner: plannerStore.planner,
      plannedDays: plannerStore.plannedDays,
      emptyDays: plannerStore.emptyDays,
      clearPlanner: plannerStore.clearPlanner,
      removeMeal: plannerStore.removeMeal
    };
  }
};
</script>