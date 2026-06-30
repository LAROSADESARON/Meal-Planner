<template>
  <!-- NAVBAR PRINCIPAL -->
  <!-- bg-gray-800: fondo oscuro elegante -->
  <!-- text-white: texto blanco para contraste -->
  <!-- px-6 py-4: padding interno -->
  <!-- shadow-lg: sombra para darle profundidad -->
  <!-- flex justify-between: logo a la izquierda, menú a la derecha -->
  <nav class="bg-gray-800 text-white px-6 py-4 shadow-lg flex items-center justify-between">

    <!-- LOGO / NOMBRE DE LA APP -->
    <!-- router-link: enlace que navega sin recargar la página -->
    <!-- to="/": lleva al Home -->
    <!-- text-2xl: tamaño grande -->
    <!-- font-bold: negrita -->
    <!-- tracking-wide: separación de letras -->
    <!-- hover:text-yellow-300: cambia color al pasar el mouse -->
    <!-- transition: suaviza la animación -->
    <router-link 
      to="/" 
      class="text-2xl font-bold tracking-wide hover:text-yellow-300 transition"
    >
      Meal Planner Pro
    </router-link>

    <!-- MENÚ DE NAVEGACIÓN (SOLO EN ESCRITORIO) -->
    <!-- hidden md:flex: oculto en móvil, visible en pantallas medianas -->
    <!-- gap-8: separación entre elementos -->
    <!-- text-lg: tamaño de texto más grande -->
    <ul class="hidden md:flex gap-8 text-lg">

      <!-- ITEM: INICIO -->
      <!-- Cada li contiene un router-link -->
      <li>
        <router-link 
          to="/" 
          class="hover:text-yellow-300 transition"
        >
          Inicio
        </router-link>
      </li>

      <!-- ITEM: BUSCAR RECETAS -->
      <li>
        <router-link 
          to="/search" 
          class="hover:text-yellow-300 transition"
        >
          Buscar recetas
        </router-link>
      </li>

      <!-- ITEM: PLANNER SEMANAL -->
      <li>
        <router-link 
          to="/planner" 
          class="hover:text-yellow-300 transition"
        >
          Planner semanal
        </router-link>
      </li>

      <!-- ITEM: FAVORITOS -->
      <li>
        <router-link 
          to="/favorites" 
          class="hover:text-yellow-300 transition"
        >
          Favoritos
        </router-link>
      </li>

    </ul>
  </nav>
</template>

<script>
export default {
  /*
    ⭐ COMPONENTE NAVBAR
    - name: nombre del componente
    - No necesita lógica (data, methods) porque solo muestra enlaces
    - Se usa en App.vue para que aparezca en todas las páginas
  */
  name: 'Navbar'
};
</script>