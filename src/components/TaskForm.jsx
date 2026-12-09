import { useState } from "react";
import { InputField } from "./InputField";
import { Button } from "./Button";

export function TaskForm({ onAdd, disabled = false }) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const trimmed = text.trim();
    if (!trimmed) return;

    onAdd(trimmed);
    setText("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-row justify-center items-center gap-2.5 w-full">
      <InputField type="text" placeholder="Add task here..." aria-label="New Task" value={text} disabled={disabled} onChange={(e) => setText(e.target.value)}></InputField>
      <Button variant="primary" type="submit">
        Add
      </Button>
    </form>
  );
}
