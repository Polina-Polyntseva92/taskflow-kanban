import type { Task, CreateTaskDto, UpdateTaskDto } from "../types/task";

const STORAGE_KEY = 'taskflow_tasks_v1';

const delay = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

const INITIAL_TASKS: Task[] = [
  {
    id: '1',
    title: 'Настроить архитектуру проекта и Redux Toolkit',
    description: 'Создать структуру папок, типизировать стор и подключить слайсы.',
    status: 'done',
    priority: 'high',
    assignee: 'Анна',
    createdAt: '2026-12-01T10:00:00.000Z',
    dueDate: '2026-12-05',
  },
  {
    id: '2',
    title: 'Реализовать Drag-and-Drop для карточек',
    description: 'Добавить возможность перетаскивать задачи между колонками статусов.',
    status: 'in-progress',
    priority: 'high',
    assignee: 'Андрей',
    createdAt: '2026-12-03T12:30:00.000Z',
    dueDate: '2026-12-12',
  },
  {
    id: '3',
    title: 'Покрыть бизнес-логику unit-тестами',
    description: 'Написать тесты на редьюсеры, селекторы и валидацию форм на Jest.',
    status: 'todo',
    priority: 'medium',
    assignee: 'Игорь',
    createdAt: '2026-12-06T09:15:00.000Z',
    dueDate: '2026-12-15',
  },
  {
    id: '4',
    title: 'Проверить доступность (a11y) и навигацию с клавиатуры',
    description: 'Добавить ARIA-атрибуты для модальных окон и выпадающих списков.',
    status: 'todo',
    priority: 'low',
    assignee: 'Мария',
    createdAt: '2026-12-07T14:20:00.000Z',
    dueDate: '',
  },
];

const getStoredTasks = (): Task[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if(!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_TASKS));
      return INITIAL_TASKS;
    }
    return JSON.parse(raw) as Task[];
  } catch {
    return INITIAL_TASKS;
  }
};

const saveTasks = (tasks: Task[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
};

export const tasksApi = {
  async fetchTasks(): Promise<Task[]> {
    await delay(400);
    return getStoredTasks();
  },

  async createTask(dto: CreateTaskDto): Promise<Task> {
    await delay(400);
    const tasks = getStoredTasks();
    const newTask: Task = {
      ...dto,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    saveTasks([newTask, ...tasks]);
    return newTask;
  },

  async updateTask(dto: UpdateTaskDto): Promise<Task> {
    await delay(400);
    const tasks = getStoredTasks();
    const index = tasks.findIndex((t) => t.id === dto.id);

    if(index === -1) {
      throw new Error('Задача не найдена');
    }

    const updatedTask: Task = {
      ...tasks[index],
      ...dto,
    };

    const updatedList = [...tasks];
    updatedList[index] = updatedTask;
    saveTasks(updatedList);

    return updatedTask;
  },

  async deleteTask(id: string): Promise<string> {
    await delay(400);
    const tasks = getStoredTasks();
    const filtered = tasks.filter((t) => t.id !== id);
    saveTasks(filtered);
    return id;
  },
};