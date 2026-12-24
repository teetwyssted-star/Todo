import { ListTodoIcon } from "lucide-react";

export const TaskHeader = () => (
    <header className="flex justify-start items-center gap-3 pt-8 py-6 pl-8">
        <span 
        className="flex items-center text-[#23735A] bg-[#E5F2ED] size-{24} p-2.5 rounded-[16px]">
            <ListTodoIcon/>
        </span>
        <h1 className="text-[#213D35] font-semibold text-2xl">My tasks.</h1>
    </header>
)