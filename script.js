// script.js

// Inicializar animaciones de biblioteca AOS
AOS.init({
    once: false,
    duration: 800
});

// Selectores de Elementos Interactivos del Menú
const menuToggle = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');
const overlay = document.getElementById('overlay');
const links = document.querySelectorAll('.nav-links li');

// Alternar estados del menú móvil
function toggleMenu(){
    navLinks.classList.toggle('active');
    overlay.classList.toggle('active');
    menuToggle.classList.toggle('is-active');

    links.forEach((link, index) => {
        if(link.style.animation){
            link.style.animation = '';
        } else {
            link.style.animation = `navLinkFade 0.4s ease forwards ${index / 7 + 0.2}s`;
        }
    });
}

// Eventos de escucha para abrir/cerrar menús
menuToggle.addEventListener('click', toggleMenu);
overlay.addEventListener('click', toggleMenu);

// Cerrar automáticamente al presionar una opción del menú
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        if(navLinks.classList.contains('active')){
            toggleMenu();
        }
    });
});

// Desplazamiento suave para los anclajes internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if(target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});