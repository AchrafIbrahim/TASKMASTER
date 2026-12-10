import { Button } from "./Button";
import { IconCheck } from "./icons/IconCheck";

export function TaskItem({ task, onToggle, onDelete }) {
  const { id, text, done } = task;

  return (
    <li className="flex flex-row items-stretch gap-2 md:gap-3">
      <label className={`flex min-w-0 flex-1 cursor-pointer items-start gap-2.5 md:gap-3 rounded-[10px] px-4 py-3 transition-colors ${done ? "bg-semantic-success-light-active" : "bg-light-hover-tertiary"}`}>
        <span className="flex h-lh shrink-0 items-center">
          <input type="checkbox" className="peer sr-only" checked={done} onChange={() => onToggle(id)} />
          <span
            className="flex size-4 shrink-0 items-center justify-center rounded-xs border-[0.5px] border-neutral-black bg-neutral-white
                     peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue-600"
          >
            {done && <IconCheck className="size-3" />}
          </span>
        </span>
        <span className={`min-w-0 wrap-anywhere ${done ? "line-through" : ""}`}>{text}</span>
      </label>
      {onDelete && (
        <div className="shrink-0">
          <Button variant="danger" aria-label="Hapus task" onClick={() => onDelete(id)}>
            Delete
          </Button>
        </div>
      )}
    </li>
  );
}
