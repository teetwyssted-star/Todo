import { ChangeEvent, useState } from "react";
import { CornerDownLeft, Plus } from "lucide-react";

type TaskFormProps = { onCreate: (title: string) => void };

export const TaskForm = ({ onCreate }: TaskFormProps) => {
  const [title, setTitle] = useState("");
  const handleTitleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setTitle(event.target.value);
  };
  const createTask = (event: ChangeEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim()) return;
    onCreate(title.trim());
    setTitle("");
  };
  return (
    <div className="px-8">
      <form onSubmit={createTask} className="w-full px-4 sm:px-8">
        <div className="w-full h-[74px] rounded-[16px] bg-[#F4F8F5] border border-[#DCE9E2] mt-6 flex items-center gap-2 p-2">
          <input id="new-task" required maxLength={160} value={title} onChange={handleTitleChange} placeholder="Plan this week’s projects" className="w-113.5 bg-[#FFFFFF] px-4 text-[#213D35] rounded-[12px]" />
          <button type="submit" disabled={!title.trim()} className="shrink-0 bg-[#236B53] w-[105px] sm:w-[128px] h-[48px] rounded-[12px] text-white text-[12px] sm:text-[14px] font-semibold flex gap-2 items-center justify-center">
            <Plus />
            Add task
          </button>
        </div>
        <div className="w-full h-[57px] flex justify-end items-start">
          <p className="text-[11px] text-[#7A8881] font-normal flex items-center justify-center mt-3 mr-2 sm:mr-1">
            <CornerDownLeft width="12" height="12" />
            Enter to add a task
          </p>
        </div>
      </form>
    </div>
  );
};
