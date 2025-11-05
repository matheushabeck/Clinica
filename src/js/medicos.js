// medicos.js
const LS_KEY_MEDICOS = 'clinica_medicos';
let medicos = [];

async function carregarMedicos() {
  const fromLS = localStorage.getItem(LS_KEY_MEDICOS);
  if (fromLS) {
    medicos = JSON.parse(fromLS);
    return;
  }
  const res = await fetch('../src/data/medicos.json');
  medicos = await res.json();
  localStorage.setItem(LS_KEY_MEDICOS, JSON.stringify(medicos));
}

function salvarMedicosLS() {
  localStorage.setItem(LS_KEY_MEDICOS, JSON.stringify(medicos));
}

function listarMedicos(tbodyId = 'medicos-tbody') {
  const tbody = document.getElementById(tbodyId);
  if (!tbody) return;
  tbody.innerHTML = medicos.map(m => `
    <tr>
      <td>${m.id}</td>
      <td>${m.nome}</td>
      <td>${m.crm}</td>
      <td>${m.especialidade}</td>
      <td>${m.telefone}</td>
      <td>
        <button class="btn" onclick="editarMedico(${m.id})">✏️</button>
        <button class="btn" onclick="excluirMedico(${m.id})">❌</button>
      </td>
    </tr>
  `).join('');
}

function adicionarMedico(obj) {
  const novoId = medicos.length ? Math.max(...medicos.map(m => m.id)) + 1 : 1;
  const novo = { ...obj, id: novoId };
  medicos.push(novo);
  salvarMedicosLS();
  listarMedicos();
}

function editarMedico(id, dados) {
  medicos = medicos.map(m => m.id === id ? { ...m, ...dados } : m);
  salvarMedicosLS();
  listarMedicos();
}

function excluirMedico(id) {
  if (!confirm('Confirma exclusão?')) return;
  medicos = medicos.filter(m => m.id !== id);
  salvarMedicosLS();
  listarMedicos();
}

if (document.body.classList.contains('view-medicos')) {
  carregarMedicos().then(() => listarMedicos());
}
