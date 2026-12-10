import { useState } from "react";

export function useTasks() {
  const [tasks, setTasks] = useState([]);

  function addTask(text) {
    const newTask = { id: crypto.randomUUID(), text, done: false };
    setTasks((prev) => [...prev, newTask]);
  }

  function toggleTask(id) {
    setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  return { tasks, addTask, toggleTask, deleteTask };
}
