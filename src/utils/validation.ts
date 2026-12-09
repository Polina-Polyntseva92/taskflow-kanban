import type { CreateTaskDto } from "../types/task";

export type TaskFormErrors = Partial<Record<keyof CreateTaskDto, string>>;

export const validateTaskForm = (values: CreateTaskDto): TaskFormErrors => {
  const errors: TaskFormErrors = {};

  const titleTrimmed = values.title.trim();
  if (!titleTrimmed) {
    errors.title = 'Введите название задачи';
  } else if (titleTrimmed.length < 3) {
    errors.title = 'Название должно содержать минимум 3 символа';
  } else if (titleTrimmed.length > 100) {
    errors.title = 'Название не должно превышать 100 символов';
  }

  if (values.description.trim().length > 500) {
    errors.description = 'Описание не должно превышать 500 символов';
  }

  if (!values.assignee.trim()) {
    errors.assignee = 'Укажите исполнителя';
  }

  return errors;
};

export const hasFormErrors = (errors: TaskFormErrors): boolean => {
  return Object.keys(errors).length > 0;
};