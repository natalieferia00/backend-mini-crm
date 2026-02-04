const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());


mongoose.connect('mongodb://127.0.0.1:27017/crm_db')
  .then(() => console.log(" Conectado a MongoDB"))
  .catch(err => console.error(" Error:", err));


const Cliente = mongoose.model('Cliente', {
  nombre: String,
  valor: Number,
  estado: { type: String, default: 'En Proceso' },
  fecha: { type: Date, default: Date.now }
});


app.get('/clientes', async (req, res) => {
  const lista = await Cliente.find().sort({ fecha: -1 });
  res.json(lista);
});


app.post('/clientes', async (req, res) => {
  const nuevo = new Cliente(req.body);
  await nuevo.save();
  res.json(nuevo);
});


app.patch('/clientes/:id', async (req, res) => {
  const actualizado = await Cliente.findByIdAndUpdate(
    req.params.id, 
    { estado: req.body.estado }, 
    { new: true }
  );
  res.json(actualizado);
});


app.delete('/clientes/:id', async (req, res) => {
  await Cliente.findByIdAndDelete(req.params.id);
  res.json({ mensaje: "Eliminado" });
});

app.listen(5000, () => console.log("🚀 Servidor en http://localhost:5000"));