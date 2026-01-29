import { create } from 'zustand';
import { persist } from 'zustand/middleware'; // 1. Bunu import et
import type { Task, Status } from '../types';

interface TaskStore {
  tasks: Task[];
  draggedTaskId: string | null;
  isModalOpen: boolean;
  addTask: (title: string, status: Status) => void;
  deleteTask: (id: string) => void;
  updateTaskStatus: (id: string, status: Status) => void;
  setDraggedTaskId: (id: string | null) => void;
  openModal: () => void;
  closeModal: () => void;
}

// 2. create funksiyasını persist ilə əhatə edirik
export const useTaskStore = create<TaskStore>()(
  persist(
    (set) => ({
      tasks: [],
      draggedTaskId: null,
      isModalOpen: false,

      addTask: (title, status) =>
        set((state) => ({
          tasks: [
            ...state.tasks,
            { id: Date.now().toString(), title, status, createdAt: Date.now() },
          ],
        })),

      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        })),

      updateTaskStatus: (id, status) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, status } : task
          ),
        })),

      setDraggedTaskId: (id) => set({ draggedTaskId: id }),
      openModal: () => set({ isModalOpen: true }),
      closeModal: () => set({ isModalOpen: false }),
    }),
    {
      name: 'task-store', // 3. LocalStorage-də bu adla yadda qalacaq
      // draggedTaskId və isModalOpen-i yadda saxlamağa ehtiyac yoxdur, sadəcə taskları saxlayaq:
      partialize: (state) => ({ tasks: state.tasks }), 
    }
  )
);