// consultas.js
const LS_KEY_CONSULTAS = 'clinica_consultas';
let consultas = [];

async function carregarConsultas() {
  const fromLS = localStorage.getItem(LS_KEY_CONSULTAS);
  if (fromLS) {
    consultas = JSON.parse(fromLS);
    return;
  }
  const res = await fetch('../src/data/consultas.json');
  consultas = await res.json();
  localStorage.setItem(LS_KEY_CONSULTAS, JSON.stringify(consultas));
}

function salvarConsultasLS() {
  localStorage.setItem(LS_KEY_CONSULTAS, JSON.stringify(consultas));
}

function listarConsultas(tbodyId = 'consultas-tbody') {
  const tbody = document.getElementById(tbodyId);
  if (!tbody) return;
  tbody.innerHTML = consultas.map(c => `
    <tr>
      <td>${c.id}</td>
      <td>${c.paciente}</td>
      <td>${c.medico}</td>
      <td>${c.data}</td>
      <td>${c.hora}</td>
      <td>
        <button class="btn" onclick="editarConsulta(${c.id})">✏️</button>
        <button class="btn" onclick="excluirConsulta(${c.id})">❌</button>
      </td>
    </tr>
  `).join('');
}

function adicionarConsulta(obj) {
  const novoId = consultas.length ? Math.max(...consultas.map(c => c.id)) + 1 : 1;
  const novo = { ...obj, id: novoId };
  consultas.push(novo);
  salvarConsultasLS();
  listarConsultas();
}

function editarConsulta(id, dados) {
  consultas = consultas.map(c => c.id === id ? { ...c, ...dados } : c);
  salvarConsultasLS();
  listarConsultas();
}

function excluirConsulta(id) {
  if (!confirm('Confirma exclusão?')) return;
  consultas = consultas.filter(c => c.id !== id);
  salvarConsultasLS();
  listarConsultas();
}

if (document.body.classList.contains('view-consultas')) {
  carregarConsultas().then(() => listarConsultas());
}
