import { TaskForm } from "./components/TaskForm";

export default function App() {
  return (
    <main className="min-h-screen w-full flex justify-center p-4">
      <div className="p-mobile md:p-ipad lg:p-desktop max-w-132 w-full h-fit flex flex-col justify-center items-center gap-9">
        <h1 className="text-title-xl text-neutral-black">TASKMASTER</h1>
        <TaskForm onAdd={(text) => console.log("New Task:", text)}></TaskForm>
      </div>
    </main>
  );
}
