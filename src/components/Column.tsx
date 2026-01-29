import { useMemo } from "react";
import { useTaskStore } from "../store/useTaskStore";
import type { Status } from "../types";
import TaskCard from "./TaskCard";
import { AnimatePresence } from "framer-motion";

interface ColumnProps {
  title: string;
  status: Status;
}

export default function Column({ title, status }: ColumnProps) {
  const { tasks, updateTaskStatus, draggedTaskId, setDraggedTaskId } = useTaskStore();

  // FILTER LOGIC:
  // Hər sütun ancaq özünə aid olan taskları götürür.
  // useMemo istifadə edirik ki, hər renderdə yenidən filterləməsin (Performance!).
  const filteredTasks = useMemo(
    () => tasks.filter((task) => task.status === status),
    [tasks, status]
  );

  // DRAG & DROP Hadisələri:
  
  // 1. handleDrop: Taskı sütunun üstünə buraxanda işə düşür
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault(); // Brauzerin standart hərəkətini bloklayırıq
    if (draggedTaskId) {
      updateTaskStatus(draggedTaskId, status); // Taskın statusunu dəyişirik
      setDraggedTaskId(null); // Sürükləmə bitdi
    }
  };

  // 2. handleDragOver: Sütunun üstündə gəzdirəndə icazə vermək lazımdır
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault(); // Bu mütləqdir, yoxsa Drop işləməz!
  };

  return (
    <div 
      className="flex-1 min-w-[300px] flex flex-col gap-4 bg-gray-50/50 rounded-xl p-4 border border-dashed border-gray-300"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      {/* ... Header hissəsi eyni qalır */}
      <div className="flex justify-between items-center mb-2">
         {/* ... */}
      </div>

      <div className="flex flex-col gap-3 h-full min-h-[200px]">
        {/* AnimatePresence əlavə edirik */}
        <AnimatePresence>
          {filteredTasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}