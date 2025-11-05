// especialidades.js
const LS_KEY_ESPECIALIDADES = 'clinica_especialidades';
let especialidades = [];

async function carregarEspecialidades() {
  const fromLS = localStorage.getItem(LS_KEY_ESPECIALIDADES);
  if (fromLS) {
    especialidades = JSON.parse(fromLS);
    return;
  }
  const res = await fetch('../src/data/especialidades.json');
  especialidades = await res.json();
  localStorage.setItem(LS_KEY_ESPECIALIDADES, JSON.stringify(especialidades));
}

function salvarEspecialidadesLS() {
  localStorage.setItem(LS_KEY_ESPECIALIDADES, JSON.stringify(especialidades));
}

function listarEspecialidades(tbodyId = 'especialidades-tbody') {
  const tbody = document.getElementById(tbodyId);
  if (!tbody) return;
  tbody.innerHTML = especialidades.map(e => `
    <tr>
      <td>${e.id}</td>
      <td>${e.nome}</td>
      <td>${e.descricao}</td>
      <td>${e.area}</td>
      <td>
        <button class="btn" onclick="editarEspecialidade(${e.id})">✏️</button>
        <button class="btn" onclick="excluirEspecialidade(${e.id})">❌</button>
      </td>
    </tr>
  `).join('');
}

function adicionarEspecialidade(obj) {
  const novoId = especialidades.length ? Math.max(...especialidades.map(e => e.id)) + 1 : 1;
  const novo = { ...obj, id: novoId };
  especialidades.push(novo);
  salvarEspecialidadesLS();
  listarEspecialidades();
}

function editarEspecialidade(id, dados) {
  especialidades = especialidades.map(e => e.id === id ? { ...e, ...dados } : e);
  salvarEspecialidadesLS();
  listarEspecialidades();
}

function excluirEspecialidade(id) {
  if (!confirm('Confirma exclusão?')) return;
  especialidades = especialidades.filter(e => e.id !== id);
  salvarEspecialidadesLS();
  listarEspecialidades();
}

if (document.body.classList.contains('view-especialidades')) {
  carregarEspecialidades().then(() => listarEspecialidades());
}
