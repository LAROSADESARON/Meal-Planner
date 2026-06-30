<!-- src/views/recipe/RecipeIngredients.vue -->

<template>
  <div v-if="ingredients.length > 0" class="space-y-2">
    <h2 class="text-2xl font-semibold">
      Ingredientes
    </h2>

    <ul class="list-disc list-inside text-gray-300">
      <li v-for="(item, index) in ingredients" :key="index">
        {{ item }}
      </li>
    </ul>
  </div>

  <p v-else class="text-gray-400">
    No se encontraron ingredientes para esta receta.
  </p>
</template>

<script>
export default {
  name: 'RecipeIngredients',
  props: {
    meal: {
      type: Object,
      required: false
    }
  },

  computed: {
    ingredients() {
      if (!this.meal) return [];

      const list = [];

      for (let i = 1; i <= 20; i++) {
        const ingredient = this.meal[`strIngredient${i}`];
        const measure = this.meal[`strMeasure${i}`];

        if (ingredient && ingredient.trim() !== '') {
          list.push(`${measure || ''} ${ingredient}`.trim());
        }
      }

      return list;
    }
  }
};
</script>