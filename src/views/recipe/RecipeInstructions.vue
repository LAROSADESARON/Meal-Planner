<!-- src/views/recipe/RecipeInstructions.vue -->

<template>
  <div v-if="meal" class="space-y-2">
    <h2 class="text-2xl font-semibold">
      Instrucciones
    </h2>

    <p class="text-gray-300 whitespace-pre-line">
      {{ meal.strInstructions }}
    </p>
  </div>

  <p v-else class="text-gray-400">
    No se pudieron cargar las instrucciones.
  </p>
</template>

<script>
export default {
  name: 'RecipeInstructions',
  props: {
    meal: {
      type: Object,
      required: false
    }
  }
};
</script>