// src/stores/planner.js

import { defineStore } from 'pinia';

export const usePlannerStore = defineStore('planner', {
  state: () => ({
    // Estructura de los 7 días de la semana
    planner: {
      monday: null,
      tuesday: null,
      wednesday: null,
      thursday: null,
      friday: null,
      saturday: null,
      sunday: null
    }
  }),

  getters: {
    // Devuelve cuántos días tienen receta asignada
    plannedDays(state) {
      return Object.values(state.planner).filter((meal) => meal !== null).length;
    },

    // Devuelve los días que todavía no tienen receta
    emptyDays(state) {
      return Object.entries(state.planner)
        .filter(([day, meal]) => meal === null)
        .map(([day]) => day);
    }
  },

  actions: {
    // Asigna una receta a un día concreto (reemplaza si ya había)
    assignMeal(day, meal) {
      this.planner[day] = meal;
    },

    // Elimina la receta asignada a un día
    removeMeal(day) {
      this.planner[day] = null;
    },

    // Vacía completamente el planner
    clearPlanner() {
      Object.keys(this.planner).forEach((day) => {
        this.planner[day] = null;
      });
    }
  }
});