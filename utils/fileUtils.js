const fs = require('fs');
const path = require('path');

// lee las tareas desde tasks.json y las devuelve como un array de objetos
const readTasks = () => {
  const filePath = path.join(__dirname, '..', 'tasks.json');
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

const saveTasks = (newData) => {
  const filePath = path.join(__dirname, '..', 'tasks.json');
  fs.writeFileSync(filePath, JSON.stringify(newData, null, 2));
}

const addTask = (newTask) => {
  const tasks = readTasks();
  const existingTask = tasks.some(task => task.id === newTask.id);
  if (existingTask) throw new Error('Task already exists');
  const newTasks = [...tasks, newTask];
  saveTasks(newTasks);
  return {
    message: 'Tarea añadida exitosamente',
    task: newTask
  };
}

const updateTask = (id, updatedTask) => {
  const tasks = readTasks();
  const taskIndex = tasks.findIndex(task => task.id === id);
  if (taskIndex === -1) return null;
  // mantener el id original y actualizar el resto de campos
  tasks[taskIndex] = { ...tasks[taskIndex], ...updatedTask, id };
  saveTasks(tasks);
  return { message: 'Tarea actualizada exitosamente', task: tasks[taskIndex] };
}

const deleteTask = (id) => {
  const tasks = readTasks();
  const taskIndex = tasks.findIndex(task => task.id === id);
  if (taskIndex === -1) return null;

  const allOtherTasks = tasks.filter(task => task.id !== id);
  saveTasks(allOtherTasks);
  return { message: 'Tarea eliminada exitosamente' };
}

module.exports = { 
  readTasks, 
  addTask, 
  updateTask, 
  deleteTask
};

