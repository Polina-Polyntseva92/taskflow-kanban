import { useState, type DragEvent } from "react";
import type { Task, TaskStatus } from "../../types/task";
import { TaskCard } from "./TaskCard";
import './TaskColumn.scss';

export interface TaskColumnProps {
  status: TaskStatus;
  title: string;
  tasks: Task[];
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
  onMoveTask: (taskId: string, newStatus: TaskStatus) => void;
};

export const TaskColumn = ({ status, title, tasks, onEditTask, onDeleteTask, onMoveTask }: TaskColumnProps) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e: DragEvent<HTMLElement>) => {
    e.preventDefault();
    if (!isDragOver) setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: DragEvent<HTMLElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    const taskId = e.dataTransfer.getData('text/plain');
    if (taskId) onMoveTask(taskId, status);
  };

  return (
    <section
      className={`task-column ${isDragOver ? 'task-column--drag-over' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      aria-label={title}
    >
      <header className="task-column__header">
        <h2 className="task-column__title">{title}</h2>
        <span className="task-column__count">{tasks.length}</span>
      </header>

      <ul className="task-column__list">
        {tasks.length === 0 ?
          (
            <p className="task-column__empty">Нет задач</p>
          ) : (
            tasks.map((task) => (
              <li className="task-column__item" key={task.id}>
                <TaskCard task={task} onEdit={onEditTask} onDelete={onDeleteTask} />
              </li>
            ))
          )
        }
      </ul>
    </section>
  )

}