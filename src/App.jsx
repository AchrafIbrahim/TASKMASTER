import { TaskForm } from "./components/TaskForm";
import { TaskItem } from "./components/TaskItem";
import { TaskList } from "./components/TaskList";
import { useTasks } from "./hooks/useTasks";

function App() {
  const { tasks, addTask, toggleTask, deleteTask } = useTasks();
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-start p-mobile md:p-ipad lg:p-desktop">
      <div className="flex w-full max-w-132 flex-col gap-9">
        <h1 className="text-title-xl text-neutral-black text-center">TASKMASTER</h1>
        <TaskForm onAdd={addTask}></TaskForm>
        <TaskList className="w-full flex flex-col gap-3 p-4" tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
      </div>
      <footer className="mt-auto pt-12 text-center text-caption-small"> Designed by Ibrah Maula</footer>
    </main>
  );
}

export default App;
