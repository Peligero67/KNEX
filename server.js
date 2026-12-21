import express from 'express';
import cors from 'cors';
import db from './database.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.get('/api/saludo', (req, res) => {
  res.json({ mensaje: 'Hola desde el servidor' });
});

app.get('/api/curso', (req, res) => {
  res.json({ curso: '1º DAW', alumnos: 18 });
});

app.get('/api/tareas', async (req, res) => {
  try {
    const tareas = await db('tareas')
      .leftJoin('categorias', 'tareas.categoria_id', 'categorias.id')
      .select('tareas.*', 'categorias.nombre as categoria_nombre');
    res.json(tareas);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener las tareas' });
  }
});

app.post('/api/tareas', async (req, res) => {
  try {
    const { titulo, categoria_id } = req.body;
    if (!titulo || titulo.trim() === '') {
      return res.status(400).json({ error: 'El título es obligatorio' });
    }
    const [id] = await db('tareas').insert({
      titulo: titulo.trim(),
      categoria_id: categoria_id || null,
    });
    const nuevaTarea = await db('tareas').where({ id }).first();
    res.status(201).json(nuevaTarea);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear la tarea' });
  }
});



app.listen(3000, () => {
  console.log('Servidor en http://localhost:3000');
});
