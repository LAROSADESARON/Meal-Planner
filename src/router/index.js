// ============================================================
// 📌 IMPORTS PRINCIPALES DEL ROUTER
// createRouter → crea el sistema de rutas de la SPA
// createWebHistory → activa navegación moderna sin #
// ============================================================
import { createRouter, createWebHistory } from 'vue-router';


// ============================================================
// 📌 IMPORTAMOS LAS VISTAS PRINCIPALES
// Cada una representa una página completa de la aplicación
// ============================================================
import HomeView from '../views/HomeView.vue';
import SearchView from '../views/SearchView.vue';
import PlannerView from '../views/PlannerView.vue';
import FavoritesView from '../views/FavoritesView.vue';

// ============================================================
// 📌 IMPORTAMOS EL LAYOUT DE RECETA
// Este archivo DEBE estar en: src/views/recipe/RecipeLayout.vue
// Si no está ahí, Vite dará error.
// ============================================================
import RecipeLayout from '../views/RecipeLayout.vue';
// ============================================================
// 📌 IMPORTAMOS LAS SUB-VISTAS DE UNA RECETA
// Estas se mostrarán dentro del RecipeLayout
// ============================================================
import RecipeInfo from '../views/recipe/RecipeInfo.vue';
import RecipeIngredients from '../views/recipe/RecipeIngredients.vue';
import RecipeInstructions from '../views/recipe/RecipeInstructions.vue';


// ============================================================
// 📌 DEFINICIÓN DE TODAS LAS RUTAS DE LA APLICACIÓN
// Cada objeto del array "routes" es una página accesible
// ============================================================
const routes = [

  // ------------------------------------------------------------
  // 🏠 Página de inicio
  // ------------------------------------------------------------
  {
    path: '/',
    name: 'home',
    component: HomeView
  },

  // ------------------------------------------------------------
  // 🔍 Página de búsqueda de recetas (API TheMealDB)
  // ------------------------------------------------------------
  {
    path: '/search',
    name: 'search',
    component: SearchView
  },

  // ------------------------------------------------------------
  // 📅 Planner semanal (Pinia)
  // ------------------------------------------------------------
  {
    path: '/planner',
    name: 'planner',
    component: PlannerView
  },

  // ------------------------------------------------------------
  // ⭐ Lista de favoritos
  // ------------------------------------------------------------
  {
    path: '/favorites',
    name: 'favorites',
    component: FavoritesView
  },

  // ------------------------------------------------------------
  // 🍽️ Layout de receta con rutas hijas
  // /recipe/:id → página base
  // /recipe/:id/info → info general
  // /recipe/:id/ingredients → ingredientes
  // /recipe/:id/instructions → instrucciones
  // ------------------------------------------------------------
  {
    path: '/recipe/:id',
    name: 'recipe',
    component: RecipeLayout,

    // Rutas hijas que se renderizan dentro del <router-view> del layout
    children: [
      {
        path: 'info',
        name: 'recipe-info',
        component: RecipeInfo
      },
      {
        path: 'ingredients',
        name: 'recipe-ingredients',
        component: RecipeIngredients
      },
      {
        path: 'instructions',
        name: 'recipe-instructions',
        component: RecipeInstructions
      }
    ]
  }
];


// ============================================================
// 📌 CREAMOS EL ROUTER
// - history: URLs limpias sin #
// - routes: lista de páginas definidas arriba
// ============================================================
const router = createRouter({
  history: createWebHistory(),
  routes
});


// ============================================================
// 📌 EXPORTAMOS EL ROUTER PARA USARLO EN main.js
// ============================================================
export default router;