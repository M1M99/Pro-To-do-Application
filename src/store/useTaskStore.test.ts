import { describe, it, expect, beforeEach } from 'vitest';
import { useTaskStore } from './useTaskStore';

// Test bloku başlayır
describe('Task Store (Məntiq Testi)', () => {
  
  // Hər testdən əvvəl Store-u təmizləyirik ki, testlər bir-birinə qarışmasın
  beforeEach(() => {
    useTaskStore.setState({ tasks: [], isModalOpen: false });
  });

  // TEST 1: Task əlavə olunurmu?
  it('Task əlavə edilməlidir', () => {
    // 1. Store-dan funksiyanı götür
    const { addTask } = useTaskStore.getState();

    // 2. İşlət
    addTask('Test Taskı', 'TODO');

    // 3. Yoxla (Expectation)
    const tasks = useTaskStore.getState().tasks;
    expect(tasks.length).toBe(1); // Sayı 1 olmalıdır
    expect(tasks[0].title).toBe('Test Taskı'); // Adı düz olmalıdır
    expect(tasks[0].status).toBe('TODO'); // Statusu düz olmalıdır
  });

  // TEST 2: Task silinirmi?
  it('Task silinməlidir', () => {
    const { addTask, deleteTask } = useTaskStore.getState();

    // Əvvəl yaradırıq
    addTask('Silinəcək Task', 'TODO');
    const taskId = useTaskStore.getState().tasks[0].id;

    // Sonra silirik
    deleteTask(taskId);

    // Yoxlayırıq: Sayı 0 olmalıdır
    expect(useTaskStore.getState().tasks.length).toBe(0);
  });

  // TEST 3: Status dəyişirmi?
  it('Task statusu yenilənməlidir', () => {
    const { addTask, updateTaskStatus } = useTaskStore.getState();

    addTask('Status Task', 'TODO');
    const taskId = useTaskStore.getState().tasks[0].id;

    // Statusu dəyişirik: TODO -> DONE
    updateTaskStatus(taskId, 'DONE');

    // Yoxlayırıq
    expect(useTaskStore.getState().tasks[0].status).toBe('DONE');
  });
});