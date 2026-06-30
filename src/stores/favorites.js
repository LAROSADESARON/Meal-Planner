// ============================================================
// 📌 IMPORTAMOS defineStore PARA CREAR UN STORE DE PINIA
// ============================================================
import { defineStore } from 'pinia';


// ============================================================
// 📌 CREAMOS EL STORE "favorites"
// Este store controla TODO lo relacionado con favoritos:
// - Añadir receta
// - Eliminar receta
// - Saber si una receta es favorita
// - Alternar favorito (corazón lleno/vacío)
// ============================================================
export const useFavoritesStore = defineStore('favorites', {

  // ============================================================
  // 🧠 STATE — Datos reactivos del store
  // Aquí guardamos la lista de recetas favoritas.
  // Cada receta tiene: id, name, image, area, category
  // ============================================================
  state: () => ({
    favoriteRecipes: []
  }),


  // ============================================================
  // 🔍 GETTERS — Propiedades derivadas (como computed)
  // Se usan para obtener información sin modificar el estado.
  // ============================================================
  getters: {

    // Devuelve cuántas recetas hay en favoritos
    favoritesCount(state) {
      return state.favoriteRecipes.length;
    },

    // Saber si una receta está en favoritos
    // Recibe un ID y devuelve true/false
    // Esto permite que el corazón cambie automáticamente
    isFavorite: (state) => {
      return (id) => state.favoriteRecipes.some(fav => fav.id === id);
    }
  },


  // ============================================================
  // 🛠 ACTIONS — Funciones que modifican el estado
  // Aquí van todas las operaciones que cambian favoritos.
  // ============================================================
  actions: {

    // ------------------------------------------------------------
    // ➕ Añadir receta a favoritos
    // Evita duplicados comprobando si ya existe
    // ------------------------------------------------------------
    addFavorite(meal) {
      const exists = this.favoriteRecipes.some(fav => fav.id === meal.id);

      // Si ya existe, no hacemos nada
      if (exists) return;

      // Si no existe, la añadimos
      this.favoriteRecipes.push(meal);
    },


    // ------------------------------------------------------------
    // ❌ Eliminar receta de favoritos por ID
    // Filtra la lista dejando solo las que NO coinciden
    // ------------------------------------------------------------
    removeFavorite(id) {
      this.favoriteRecipes = this.favoriteRecipes.filter(
        fav => fav.id !== id
      );
    },


    // ------------------------------------------------------------
    // ❤️ Alternar favorito (corazón lleno/vacío)
    // Si ya es favorito → lo elimina
    // Si no lo es → lo añade
    // Esto permite el botón toggle en RecipeCard.vue
    // ------------------------------------------------------------
    toggleFavorite(meal) {
      if (this.isFavorite(meal.id)) {
        this.removeFavorite(meal.id);   // Quitar de favoritos
      } else {
        this.addFavorite(meal);         // Añadir a favoritos
      }
    }
  }
});