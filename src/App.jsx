import { IconEdit } from "./components/icons/IconEdit";

export default function App() {
  return (
    <h1 className="flex items-center gap-2 p-8 text-title-xl text-semantic-error">
      TASKMASTER
      <IconEdit className="size-4" />
    </h1>
  );
}
