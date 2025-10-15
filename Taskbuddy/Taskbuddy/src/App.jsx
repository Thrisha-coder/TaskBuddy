import React, { useEffect, useState } from 'react';
import Taskform from './components/Taskform';
import Tasklist from './components/Tasklist';
import Progresstracker from './components/Progresstracker';

export default function App() {
  const [tasks, settasks] = useState([]);

  // ✅ Load saved tasks once when app starts
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('tasks')) || [];
    settasks(saved);
  }, []);

  // ✅ Save tasks whenever they change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // ✅ Add new task
  const addTask = (task) => {
    settasks([...tasks, task]);
  };

  // ✅ Clear all tasks
  const clearAll = () => {
    settasks([]);
    localStorage.removeItem('tasks');
  };

  return (
    <div>
      <h1>Task Buddy</h1>
      <p>Your friendly Task Manager</p>
      <Taskform addTask={addTask} />
      <Tasklist tasks={tasks} />
      updatetask tasks = {tasks}
      deletetask tasks = {tasks}  
      <Progresstracker tasks={tasks} />
      <button onClick={clearAll}>Clear all Tasks</button>
    </div>
  );
}
