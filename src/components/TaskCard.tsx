import toast from "react-hot-toast";
import { useTaskStore } from "../store/useTaskStore";
import type{ Task } from "../types";
import { motion } from "framer-motion"; // 1. Import et

interface TaskCardProps {
  task: Task;
}

export default function TaskCard({ task }: TaskCardProps) {
  const { deleteTask, setDraggedTaskId } = useTaskStore();

  return (
    <motion.div // 2. motion.div istifadə et
      layout // 3. Bu sehrli koddur: avtomatik animasiya verir yer dəyişəndə
      layoutId={task.id} // Sürüklənəndə React elementin eyni olduğunu bilsin
      draggable
      onDragStart={() => setDraggedTaskId(task.id)}
      
      // Giriş və Çıxış animasiyaları
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.2 }}
      
      className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow flex justify-between items-start"
    >
      <div>
        <h3 className="font-semibold text-gray-800">{task.title}</h3>
        <span className={`text-xs px-2 py-1 rounded-full mt-2 inline-block font-medium
          ${task.status === 'TODO' ? 'bg-gray-100 text-gray-600' : ''}
          ${task.status === 'IN_PROGRESS' ? 'bg-blue-100 text-blue-600' : ''}
          ${task.status === 'DONE' ? 'bg-green-100 text-green-600' : ''}
        `}>
          {task.status}
        </span>
      </div>

      <button 
        onClick={() => {deleteTask(task.id);toast.error('Task silindi!');}}
        className="text-gray-400 hover:text-red-500 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
        </svg>
      </button>
    </motion.div>
  );
}