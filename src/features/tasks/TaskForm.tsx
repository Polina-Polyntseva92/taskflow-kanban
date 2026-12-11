import { useState, useId, type ChangeEvent, type SubmitEvent } from "react";
import { Button } from "../../components/Button/Button";
import './TaskForm.scss';
import { validateTaskForm, hasFormErrors, type TaskFormErrors } from "../../utils/validation";
import {
  type CreateTaskDto,
  type Task,
  type TaskPriority,
  type TaskStatus
} from "../../types/task";

export interface TaskFormProps {
  initialTask?: Task;
  isSubmitting?: boolean;
  onSubmit: (value: CreateTaskDto) => void;
  onCancel: () => void;
};

export const TaskForm = ({ initialTask, isSubmitting = false, onSubmit, onCancel }: TaskFormProps) => {
  const formId = useId();

  const [values, setValues] = useState<CreateTaskDto>({
    title: initialTask?.title ?? '',
    description: initialTask?.description ?? '',
    status: initialTask?.status ?? 'todo',
    priority: initialTask?.priority ?? 'medium',
    assignee: initialTask?.assignee ?? '',
    dueDate: initialTask?.dueDate ?? '',
  });

  const [errors, setErrors] = useState<TaskFormErrors>({});

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const fieldName = name as keyof CreateTaskDto;

    setValues((prev) => ({ ...prev, [fieldName]: value }));

    if (errors[fieldName]) {
      setErrors((prev) => ({ ...prev, [fieldName]: undefined }));
    };
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validateTaskForm(values);
    if (hasFormErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    onSubmit({
      ...values,
      title: values.title.trim(),
      description: values.description.trim(),
      assignee: values.assignee.trim(),
    });
  };

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <div className="task-form__field">
        <label className="task-form__label" htmlFor={`${formId}-title`}>
          Название задачи
        </label>
        <input
          className={`task-form__input ${errors.title ? 'task-form__input--error' : ''}`}
          id={`${formId}-title`}
          name="title"
          type="text"
          placeholder="Введите название задачи"
          value={values.title}
          onChange={handleChange}
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? `${formId}-title-error` : undefined}
        />
        {errors.title && (
          <span
            className="task-form__error"
            id={`${formId}-title-error`}
            role="alert"
          >{errors.title}</span>
        )}
      </div>

      <div className="task-form__field">
        <label className="task-form__label" htmlFor={`${formId}-description`}>
          Описание
        </label>
        <textarea
          className={`task-form__textarea 
            ${errors.description ? 'task-form__textarea--error' : ''}`}
          id={`${formId}-description`}
          name="description"
          rows={3}
          placeholder="Введите описание"
          value={values.description}
          onChange={handleChange}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? `${formId}-description-error` : undefined}
        />
        {errors.description && (
          <span
            className="task-form__error"
            id={`${formId}-description-error`}
            role="alert"
          >{errors.description}</span>
        )}
      </div>

      <div className="task-form__row">
        <div className="task-form__field">
          <label className="task-form__label" htmlFor={`${formId}-status`}>
            Статус
          </label>
          <select
            className="task-form__select"
            id={`${formId}-status`}
            name="status"
            value={values.status as TaskStatus}
            onChange={handleChange}
          >
            <option value="todo">Очередь</option>
            <option value="in-progress">В работе</option>
            <option value="done">Готово</option>
          </select>
        </div>
      </div>

      <div className="task-form__field">
        <label className="task-form__label" htmlFor={`${formId}-priority`}>
          Приоритет
        </label>
        <select
          className="task-form__select"
          id={`${formId}-priority`}
          name="priority"
          value={values.priority as TaskPriority}
          onChange={handleChange}
        >
          <option value="low">Низкий</option>
          <option value="medium">Средний</option>
          <option value="high">Высокий</option>
        </select>
      </div>

      <div className="task-form__row">
        <div className="task-form__field">
          <label className="task-form__label" htmlFor={`${formId}-assignee`}>
            Исполнитель
          </label>
          <input
            className={`task-form__input ${errors.assignee ? 'task-form__input--error' : ''}`}
            id={`${formId}-assignee`}
            name="assignee"
            type="text"
            placeholder="Имя исполнителя"
            value={values.assignee}
            onChange={handleChange}
            aria-invalid={Boolean(errors.assignee)}
            aria-describedby={errors.assignee ? `${formId}-assignee-error` : undefined}
          />
          {errors.assignee && (
            <span
              className="task-form__error"
              id={`${formId}-assignee-error`}
              role="alert"
            >{errors.assignee}</span>
          )}
        </div>
        <div className="task-form__field">
          <label className="task-form__label" htmlFor={`${formId}-dueDate`}>
            Дедлайн
          </label>
          <input
            className="task-form__input"
            id={`${formId}-dueDate`}
            name="dueDate"
            type="date"
            value={values.dueDate}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="task-form__actions">
        <Button variant="secondary" onClick={onCancel} disabled={isSubmitting}>
          Отмена
        </Button>
        <Button type="submit" isLoading={isSubmitting} >
          {initialTask ? 'Сохранить' : 'Создать задачу'}
        </Button>
      </div>
    </form>
  );
};