import { IconEdit } from "./components/icons/IconEdit";
import { Button } from "./components/Button";
import { InputField } from "./components/InputField";

export default function App() {
  return (
    <div className="p-ipad">
      <h1 className="flex items-center gap-2 p-8 text-title-xl text-semantic-error">
        TASKMASTER
        <IconEdit className="size-4" />
      </h1>
      <Button variant="danger">Delete</Button>
      <InputField type="text" placeholder="Tambah task baru..." onChange={(e) => setText(e.target.value)}></InputField>
    </div>
  );
}
