export type TaskStatus = 'todo' | 'in-progress' | 'done';

export type TaskPriority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  assignee: string;
  createdAt: string;
  dueDate: string;
};

export type CreateTaskDto = Omit<Task, 'id' | 'createdAt'>;

export type UpdateTaskDto = Partial<Omit<Task, 'id' | 'createdAt'>> & {
  id: string;
};

export interface TaskFilters {
  search: string;
  priority: TaskPriority | 'all';
  assignee: string;
};