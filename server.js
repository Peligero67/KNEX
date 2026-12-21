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

app.put('/api/tareas/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, completada } = req.body;
    await db('tareas').where({ id }).update({ titulo, completada });
    const tareaActualizada = await db('tareas').where({ id }).first();
    res.json(tareaActualizada);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar la tarea' });
  }
});

app.delete('/api/tareas/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await db('tareas').where({ id }).del();
    res.json({ mensaje: 'Tarea eliminada' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar la tarea' });
  }
});

app.get('/api/categorias', async (req, res) => {
  try {
    const categorias = await db('categorias').select('*');
    res.json(categorias);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener categorías' });
  }
});

app.post('/api/categorias', async (req, res) => {
  try {
    const { nombre } = req.body;
    if (!nombre || nombre.trim() === '') {
      return res.status(400).json({ error: 'El nombre es obligatorio' });
    }
    const [id] = await db('categorias').insert({ nombre: nombre.trim() });
    const nueva = await db('categorias').where({ id }).first();
    res.status(201).json(nueva);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear categoría' });
  }
});


app.listen(3000, () => {
  console.log('Servidor en http://localhost:3000');
});
