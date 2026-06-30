<!-- src/views/recipe/RecipeInfo.vue -->

<template>
  <div v-if="meal" class="space-y-2">
    <h2 class="text-2xl font-semibold">
      Información general
    </h2>

    <p class="text-gray-300">
      Origen: {{ meal.strArea }} · Categoría: {{ meal.strCategory }}
    </p>

    <p class="text-gray-400 text-sm">
      Tags: {{ meal.strTags || 'Sin etiquetas' }}
    </p>
  </div>

  <p v-else class="text-gray-400">
    No se pudo cargar la información de la receta.
  </p>
</template>

<script>
export default {
  name: 'RecipeInfo',
  props: {
    meal: {
      type: Object,
      required: false
    }
  }
};
</script>