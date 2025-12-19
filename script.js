// Este código se ejecuta cuando el navegador carga el script
// 1. Selecciona los elementos HTML necesarios usando sus IDs
const menuToggle = document.getElementById('menu-toggle');
const mainNav = document.getElementById('main-nav');

// 2 Agrega un "escuchador de eventos" al botón
// Esto espera a que el usuario haga click en el botón
menuToggle.addEventListener('click', function() {
   // 3 la parte clave: Alterna la clase css 'open' en el menú (mainNav)
  // - Si la clase 'open' no esta, la añade (el css la muestra)
  // - si la clase 'open' está, la quita (el CSS la oculta)
    mainNav.classList.toggle('open');

    // Opcional : mejor la accesibilidad
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true' || false;
    menuToggle.setAttribute('aria-expanded', !isExpanded);
});

// --- 2. Funcionalidad del modo oscuro

const darkModeToggle = document.getElementById('dark-mode-toggle');
const body = document.body;

// Verficar si el usuario ya tenia activado el modo oscuro anteriormente
if (darkModeToggle) {
    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark-mode');
        darkModeToggle.textContent = '☀️' //Cambia el icono al sol
    }

    // Escuchar el clic en el botón de modo oscuro
    darkModeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        // Guardar la preferencia y cambiar el icono
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
            darkModeToggle.textContent = '☀️';
        } else {
            localStorage.setItem('theme', 'light');
            darkModeToggle.textContent = '🌙';
        }
    });
}

