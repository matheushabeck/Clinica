// src/js/menu.js
const menuHtml = `
<aside class="menu">
  <h2>Clínica Vida Saudável</h2>
  <ul>
    <li><a href="/" data-path="/">Início</a></li>
    <li><a href="/pacientes" data-path="/pacientes">Pacientes</a></li>
    <li><a href="/medicos" data-path="/medicos">Médicos</a></li>
    <li><a href="/consultas" data-path="/consultas">Consultas</a></li>
    <li><a href="/especialidades" data-path="/especialidades">Especialidades</a></li>
    <li><a href="/contato" data-path="/contato">Contato</a></li>
  </ul>
</aside>
`;

document.addEventListener('DOMContentLoaded', () => {
  const placeholder = document.getElementById('menu-placeholder') || document.querySelector('aside.menu');
  if (placeholder) {
    placeholder.innerHTML = menuHtml;

    const currentPath = window.location.pathname;
    const menuLinks = placeholder.querySelectorAll('a');

    menuLinks.forEach(link => {
      link.classList.remove('active');

      if (link.getAttribute('href') === currentPath) {
        link.classList.add('active');
      } else if (currentPath === '/' && link.getAttribute('href') === '/') {
        link.classList.add('active');
      } else if (link.getAttribute('href') !== '/' && currentPath.startsWith(link.getAttribute('href'))) {
        link.classList.add('active');
      }
    });
  }
});