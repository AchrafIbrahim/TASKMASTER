import { TaskItem } from "./TaskItem";

export function TaskList({ tasks, onToggle, onDelete }) {
  return (
    <section aria-label="Daftar task" className="min-h-32 rounded-[10px] border border-dashed border-neutral-black p-4">
      {tasks.length === 0 ? (
        <p className="py-8 text-center text-sm text-neutral-black-light-active">No task added.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {tasks.map((task) => (
            <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
          ))}
        </ul>
      )}
    </section>
  );
}
