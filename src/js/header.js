// header.js
document.addEventListener("DOMContentLoaded", () => {
  const placeholder = document.getElementById("menu-placeholder");
  if (!placeholder) return;

  placeholder.innerHTML = `
    <header class="sidebar">
      <h1 class="logo">🏥 Clínica Web</h1>
      <nav>
        <ul>
          <li><a href="../index.html">Início</a></li>
          <li><a href="../views/pacientes.html">Pacientes</a></li>
          <li><a href="../views/medicos.html">Médicos</a></li>
          <li><a href="../views/consultas.html">Consultas</a></li>
          <li><a href="../views/especialidades.html">Especialidades</a></li>
        </ul>
      </nav>
    </header>
  `;
});
