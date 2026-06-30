// src/main.js

// Importamos createApp para crear la aplicación Vue
import { createApp } from 'vue';

// Importamos el componente raíz de la aplicación
import App from './App.vue';

// Importamos el router para manejar las rutas (vistas)
import router from './router';

// Importamos createPinia para gestionar el estado global (stores)
import { createPinia } from 'pinia';

// Importamos los estilos de Tailwind (archivo donde cargamos Tailwind)
import './assets/tailwind.css';

// Creamos la instancia de Pinia
const pinia = createPinia();

// Creamos la aplicación Vue a partir del componente raíz App
const app = createApp(App);

// Registramos Pinia en la aplicación
app.use(pinia);

// Registramos el router en la aplicación
app.use(router);

// Montamos la aplicación en el elemento con id "app" del index.html
app.mount('#app');