import { useCallback, useEffect, useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "../../components/Button/Button";
import { Modal } from "../../components/Modal/Modal";
import { TaskColumn } from "../../features/tasks/TaskColumn";
import { TaskFiltersBar } from "../../features/tasks/TaskFiltersBar";
import { TaskForm } from "../../features/tasks/TaskForm";
import {
  selectFilteredTasks,
  selectTasksError,
  selectTasksLoading
} from "../../features/tasks/tasksSelectors";
import {
  addTask,
  editTask,
  fetchTasks,
  
  optimisticMoveTask,
  removeTask
} from "../../features/tasks/tasksSlice";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import type { CreateTaskDto, Task, TaskStatus } from "../../types/task";
import './BoardPage.scss';

const BOARD_CILUMNS: { status: TaskStatus, title: string }[] = [
  { status: 'todo', title: 'Очередь' },
  { status: 'in-progress', title: 'В работе' },
  { status: 'done', title: 'Готово' },
];

export const BoardPage = () => {
  const dispatch = useAppDispatch();
  const tasks = useAppSelector(selectFilteredTasks);
  const error = useAppSelector(selectTasksError);
  const loading = useAppSelector(selectTasksLoading);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  const tasksByStatus = useMemo(() => {
    const grouped: Record<TaskStatus, Task[]> = {
      todo: [],
      'in-progress': [],
      done: [],
    };

    for (const task of tasks) {
      grouped[task.status].push(task);
    };

    return grouped;
  }, [tasks]);

  const handleOpenCreate = () => {
    setEditingTask(undefined);
    setIsModalOpen(true);
  };

  const handleOpenEdit = useCallback((task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = () => {
    setEditingTask(undefined);
    setIsModalOpen(false);
  };

  const handleDeleteTask = useCallback((id: string) => {
    dispatch(removeTask(id));
  }, [dispatch]);

  const handleMoveTask = useCallback((taskId: string, newStatus: TaskStatus) => {
    dispatch(optimisticMoveTask({ id: taskId, status: newStatus }));
    dispatch(editTask({ id: taskId, status: newStatus }));
  }, [dispatch]);

  const handleFormSubmit = async (values: CreateTaskDto) => {
    setIsSubmitting(true);
    try {
      if (editingTask) {
        await dispatch(editTask({ id: editingTask.id, ...values })).unwrap();
      } else {
        await dispatch(addTask(values)).unwrap()
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="board-page">
      <div className="board-page__tollbar">
        <h1 className="board-page__title">Доска задач</h1>
        <Button onClick={handleOpenCreate}>
          <Plus size={16} aria-hidden="true" />
          <span>Новая задача</span>
        </Button>
      </div>

      <TaskFiltersBar />

      {error && <div className="board-page__error" role="alert">Ошибка: {error}</div>}

      {loading && tasks.length === 0 ? (
        <div className="board-page__loading" role="status">
          Загрузка...
        </div>
      ) : (
          <div className="board-page__columns">
            {BOARD_CILUMNS.map((col) => (
              <TaskColumn
                key={col.status}
                status={col.status}
                title={col.title}
                tasks={tasksByStatus[col.status]}
                onEditTask={handleOpenEdit}
                onDeleteTask={handleDeleteTask}
                onMoveTask={handleMoveTask}
              />
            ))}  
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingTask ? 'Редактировать задачу' : 'Новая задача'}
      >
        <TaskForm
          initialTask={editingTask}
          isSubmitting={isSubmitting}
          onSubmit={handleFormSubmit}
          onCancel={handleCloseModal}
        />
      </Modal>
    </div>
  )
}