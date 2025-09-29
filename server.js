const express = require('express');
const { readTasks, addTask, updateTask, deleteTask } = require('./utils/fileUtils');

const app = express();
const PORT = 3000;

// middleware para permitir JSON a través del body
app.use(express.json());

// POST tasks: agregar una nueva tarea
app.post('/tasks', (req, res) => {
  const task = req.body;
  try {
    const result = addTask(task);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ error: 'Error al guardar la tarea' });
  }
});

// GET tasks: obtener todas las tareas
app.get('/tasks', (req, res) => {
  const tasks = readTasks();
  res.status(200).json(tasks);
});

// PUT tasks/:id: actualizar una tarea existente
app.put('/tasks/:id', (req, res) => {
  const { id } = req.params;
  try {
    const updatedTask = updateTask(Number(id), req.body);
    if (updatedTask) {
      res.status(200).json(updatedTask);
    } else {
      res.status(404).json({ error: 'Tarea no encontrada' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Error actualizando la tarea' });
  }
});

// DELETE tasks/:id: eliminar una tarea por id
app.delete('/tasks/:id', (req, res) => {
  const { id } = req.params;
  try {
    const deleted = deleteTask(+id);
    if (deleted) {
      res.status(200).json({ message: 'Tarea eliminada exitosamente' });
    } else {
      res.status(404).json({ error: 'Tarea no encontrada' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Error borrando la tarea' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});