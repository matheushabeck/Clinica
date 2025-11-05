// pacientes.js
const LS_KEY = 'clinica_pacientes';
let pacientes = [];


async function carregarPacientes(){
const fromLS = localStorage.getItem(LS_KEY);
if(fromLS){ pacientes = JSON.parse(fromLS); return; }
const res = await fetch('../src/data/pacientes.json');
pacientes = await res.json();
localStorage.setItem(LS_KEY, JSON.stringify(pacientes));
}


function salvarLS(){ localStorage.setItem(LS_KEY, JSON.stringify(pacientes)); }


function listarPacientes(tbodyId = 'pacientes-tbody'){
const tbody = document.getElementById(tbodyId);
if(!tbody) return;
tbody.innerHTML = pacientes.map(p => `
<tr>
<td>${p.id}</td>
<td>${p.nome}</td>
<td>${p.cpf}</td>
<td>${p.idade}</td>
<td>${p.telefone}</td>
<td>
<button class="btn" onclick="abrirEditarPaciente(${p.id})">✏️</button>
<button class="btn" onclick="excluirPaciente(${p.id})">❌</button>
</td>
</tr>
`).join('');
}


function adicionarPaciente(obj){
const novoId = pacientes.length ? Math.max(...pacientes.map(p=>p.id)) + 1 : 1;
const novo = {...obj, id: novoId};
pacientes.push(novo); salvarLS(); listarPacientes();
}


function editarPaciente(id, dados){
pacientes = pacientes.map(p => p.id === id ? {...p, ...dados} : p);
salvarLS(); listarPacientes();
}


function excluirPaciente(id){
if(!confirm('Confirma exclusão?')) return;
pacientes = pacientes.filter(p => p.id !== id);
salvarLS(); listarPacientes();
}

if(document.body.classList.contains('view-pacientes')){
carregarPacientes().then(()=>listarPacientes());
}