import { TaskForm } from "./components/TaskForm";
import { TaskItem } from "./components/TaskItem";

export default function App() {
  return (
    <main className="mx-auto max-w-xl min-h-screen w-full p-mobile md:p-ipad lg:p-desktop flex justify-center">
      <div className="max-w-132 w-full h-fit flex flex-col justify-center items-center gap-9">
        <h1 className="text-title-xl text-neutral-black">TASKMASTER</h1>
        <TaskForm onAdd={(text) => console.log("New Task:", text)}></TaskForm>
        <ul className="w-full flex flex-col gap-3 p-4">
          <TaskItem task={{ id: 1, text: "Task created shown here", done: false }} onToggle={(id) => console.log("toggle", id)} onDelete={(id) => console.log("delete", id)} />
          <TaskItem task={{ id: 2, text: "Task created shown here", done: true }} onToggle={(id) => console.log("toggle", id)} onDelete={(id) => console.log("delete", id)} />
        </ul>
      </div>
    </main>
  );
}
