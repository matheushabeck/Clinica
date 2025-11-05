// server.js
const express = require('express');
const app = express();
const path = require('path');

app.use(express.static(path.join(__dirname, '/')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/consultas', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'consultas.html'));
});

app.get('/especialidades', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'especialidades.html'));
});

app.get('/medicos', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'medicos.html'));
});

app.get('/pacientes', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'paciente.html'));
});

app.get('/contato', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'contato.html'));
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
  console.log(`Página inicial: http://localhost:${PORT}/`);
  console.log(`Consultas: http://localhost:${PORT}/consultas`);
  console.log(`Especialidades: http://localhost:${PORT}/especialidades`);
  console.log(`Médicos: http://localhost:${PORT}/medicos`);
  console.log(`Pacientes: http://localhost:${PORT}/pacientes`);
  console.log(`Contato: http://localhost:${PORT}/contato`);
});