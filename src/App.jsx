import { TaskForm } from "./components/TaskForm";

export default function App() {
  return (
    <div className="p-ipad">
      <h1 className="flex items-center gap-2 p-8 text-title-xl text-semantic-error">TASKMASTER</h1>
      <TaskForm onAdd={(text) => console.log("New Task:", text)}></TaskForm>
    </div>
  );
}
