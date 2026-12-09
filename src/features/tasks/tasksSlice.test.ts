import type { RootState } from '../../store/store';
import type { Task } from '../../types/task';
import {
  selectFilteredTasks,
  selectTasksAnalytics,
} from './tasksSelectors';
import tasksReducer, {
  type TasksState,
  addTask,
  optimisticMoveTask,
  removeTask,
  resetFilters,
  setAssigneeFilter,
  setPriorityFilter,
  setSearchFilter,
} from './tasksSlice';

const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Сверстать шапку приложения',
    description: 'Адаптивная навигация и поиск',
    status: 'done',
    priority: 'high',
    assignee: 'Полина',
    createdAt: '2026-12-01T10:00:00.000Z',
    dueDate: '2026-12-05',
  },
  {
    id: '2',
    title: 'Настроить Redux фильтры',
    description: 'Фильтрация по приоритету и исполнителю',
    status: 'in-progress',
    priority: 'medium',
    assignee: 'Алексей',
    createdAt: '2026-12-02T10:00:00.000Z',
    dueDate: '2026-12-10',
  },
  {
    id: '3',
    title: 'Добавить доступность для модалки',
    description: 'Закрытие по Escape и фокус внутри окна',
    status: 'todo',
    priority: 'high',
    assignee: 'Полина',
    createdAt: '2026-12-03T10:00:00.000Z',
    dueDate: '',
  },
];

const createStateWithTasks = (tasks: Task[] = mockTasks): TasksState => ({
  items: tasks,
  filters: {
    search: '',
    priority: 'all' as const,
    assignee: 'all',
  },
  loading: false,
  error: null,
});

describe('tasksSlice reducers', () => {
  it('должен обновлять фильтры поиска, приоритета и исполнителя', () => {
    let state = createStateWithTasks();

    state = tasksReducer(state, setSearchFilter('модалки'));
    state = tasksReducer(state, setPriorityFilter('high'));
    state = tasksReducer(state, setAssigneeFilter('Полина'));

    expect(state.filters).toEqual({
      search: 'модалки',
      priority: 'high',
      assignee: 'Полина',
    });
  });

  it('должен сбрасывать фильтры к значениям по умолчаниям', () => {
    let state = createStateWithTasks();

    state = tasksReducer(state, setSearchFilter('Redux'));
    state = tasksReducer(state, setPriorityFilter('medium'));

    state = tasksReducer(state, resetFilters());

    expect(state.filters).toEqual({
      search: '',
      priority: 'all',
      assignee: 'all',
    });
  });

  it('должен менять статус задачи при перемещении', () => {
    const state = createStateWithTasks();

    const nextState = tasksReducer(
      state,
      optimisticMoveTask({ id: '3', status: 'in-progress'})
    );

    const movedTask = nextState.items.find((t) => t.id === '3');
    expect(movedTask?.status).toBe('in-progress');
  });

  it('должен добавлять задачу в начало списка при filfilled addTask', () => {
    const state = createStateWithTasks();
    const newTask: Task = {
      id: '4',
      title: 'Новая задача',
      description: 'Описание',
      status: 'todo',
      priority: 'low',
      assignee: 'Мария',
      createdAt: '2026-12-08T10:00:00.000Z',
      dueDate: '',
    };

    const nextState = tasksReducer(
      state,
      addTask.fulfilled(newTask, 'request-id', {
        title: newTask.title,
        description: newTask.description,
        status: newTask.status,
        priority: newTask.priority,
        assignee: newTask.assignee,
        dueDate: newTask.dueDate,
      })
    );

    expect(nextState.items[0]).toEqual(newTask);
    expect(nextState.items).toHaveLength(4);
  });

  it('должен удалять задачу по id при fulfilled removeTask', () => {
    const state = createStateWithTasks();

    const nextState = tasksReducer(
      state,
      removeTask.fulfilled('2', 'request-id', '2')
    );

    expect(nextState.items).toHaveLength(2);
    expect(nextState.items.some((t) => t.id === '2')).toBe(false);
  });
});

describe('tasksSelectors', () => {
  it('должен фильтровать задачи по поисковому запросу и приоритету', () => {
    const rootState = {
      tasks: {
        ...createStateWithTasks(),
        filters: {
          search: 'полина',
          priority: 'high',
          assignee: 'Полина',
        },
      },
    } as RootState;

    //Если поиск 'полина' не найден, но priority и assignee совпали
    const byAssigneeAndPriority = selectFilteredTasks({
      tasks: {
        ...createStateWithTasks(),
        filters: {
          search: '',
          priority: 'high',
          assignee: 'Полина',
        },
      },
    } as RootState);

    expect(byAssigneeAndPriority).toHaveLength(2);

    const bySearch = selectFilteredTasks({
      tasks: {
        ...createStateWithTasks(),
        filters: {
          search: 'redux',
          priority: 'all',
          assignee: 'all',
        },
      },
    } as RootState);

    expect(bySearch).toHaveLength(1);
    expect(bySearch[0].id).toBe('2');
    expect(rootState.tasks.items).toHaveLength(3);
  });

  it('должен корректно считать аналитику по задачам', () => {
    const rootState = {
      tasks: createStateWithTasks(),
    } as RootState;

    const analytics = selectTasksAnalytics(rootState);

    expect(analytics).toEqual({
      total: 3,
      byStatus: {
        todo: 1,
        'in-progress': 1,
        done: 1,
      },
      highPriorityCount: 2,
      completionRate: 33,
    })
  })
})
