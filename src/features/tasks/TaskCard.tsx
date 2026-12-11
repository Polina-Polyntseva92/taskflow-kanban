import { memo, type DragEvent } from "react";
import { Calendar, Edit2, Trash2, User } from "lucide-react";
import type { Task, TaskPriority } from "../../types/task";
import './TaskCard.scss';

const PRIORITY_LABELS: Record<TaskPriority, string> = {
  low: 'Низкий',
  medium: 'Средний',
  high: 'Высокий',
};

export interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
};

export const TaskCard = memo(({ task, onEdit, onDelete }: TaskCardProps) => {
  const handleDragStart = (e: DragEvent<HTMLElement>) => {
    e.dataTransfer.setData('text/plain', task.id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const formattedDate = task.dueDate ? new Date(task.dueDate).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'short',
  }) : null;

  return (
    <article className="task-card" draggable onDragStart={handleDragStart}>
      <div className="task-card__header">
        <span className={`task-card__priority task-card__priority--${task.priority}`}>
          {PRIORITY_LABELS[task.priority]}
        </span>
        <div className="task-card__actions">
          <button
            className="task-card__actiions-btn"
            type="button"
            onClick={() => onEdit(task)}
            aria-label={`Редактировать задачу "${task.title}"`}
          >
            <Edit2 size={14} aria-hidden="true" />
          </button>
          <button
            className="task-card__actiions-btn task-card__actiions-btn--danger"
            type="button"
            onClick={() => onDelete(task.id)}
            aria-label={`Удалить задачу "${task.title}"`}
          >
            <Trash2 size={14} aria-hidden="true" />
          </button>
        </div>
      </div>

      <h3 className="task-card__title">{task.title}</h3>

      {task.description && <p className="task-card__description">{task.description}</p>}

      <div className="task-card__footer">
        <span className="task-card__meta">
          <User size={14} aria-hidden="true" />
          <span>{task.assignee}</span>
        </span>
        {formattedDate && (
          <span className="task-card__meta">
            <Calendar size={14} aria-hidden="true" />
            <span>{formattedDate}</span>
          </span>
        )}
      </div>
    </article>
  );
});

TaskCard.displayName = 'TaskCard';