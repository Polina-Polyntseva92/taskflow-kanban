import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import { tasksApi } from "../../api/tasksApi";
import type {
  CreateTaskDto,
  Task,
  TaskFilters,
  TaskStatus,
  UpdateTaskDto,
} from '../../types/task';

export interface TasksState {
  items: Task[];
  filters: TaskFilters;
  loading: boolean;
  error: string | null;
};

const initialFilters: TaskFilters = {
  search: '',
  priority: 'all',
  assignee: 'all',
};

const initialState: TasksState = {
  items: [],
  filters: initialFilters,
  loading: false,
  error: null,
};

export const fetchTasks = createAsyncThunk<Task[], void, { rejectValue: string }>(
  'tasks/fetchTasks',
  async (_, { rejectWithValue }) => {
    try {
      return await tasksApi.fetchTasks();
    } catch(err) {
      return rejectWithValue(
        err instanceof Error ? err.message : 'Не удалось загрузить задачи'
      );
    }
  }
);

export const addTasks = createAsyncThunk<Task, CreateTaskDto, { rejectValue: string }>(
  'tasks/addTask',
  async (dto, { rejectWithValue }) => {
    try {
      return await tasksApi.createTask(dto);
    } catch(err) {
      return rejectWithValue(
        err instanceof Error ? err.message : 'Не удалось добавить задачу'
      );
    }
  }
);

export const editTask = createAsyncThunk<Task, UpdateTaskDto, { rejectValue: string }>(
  'tasks/editTask',
  async (dto, { rejectWithValue }) => {
    try {
      return await tasksApi.updateTask(dto);
    } catch(err) {
      return rejectWithValue(
        err instanceof Error ? err.message : 'Не удалось изменить задачу'
      );
    }
  }
);

export const removeTask = createAsyncThunk<string, string, { rejectValue: string }>(
  'tasks/removeTask',
  async (id: string, { rejectWithValue }) => {
    try {
      return await tasksApi.deleteTask(id);
    } catch(err) {
      return rejectWithValue(
        err instanceof Error ? err.message : 'Не удалось удалить задачу'
      );
    }
  }
);

const tasksSlise = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setSearchFilter(state, action: PayloadAction<string>) {
      state.filters.search = action.payload;
    },
    setPriorityFilter(state, action: PayloadAction<TaskFilters['priority']>) {
      state.filters.priority = action.payload;
    },
    setAssigneeFilter(state, action: PayloadAction<string>) {
      state.filters.assignee = action.payload;
    },
    resetFilter(state) {
      state.filters = initialFilters;
    },
    optimisticMoveTask(state, action: PayloadAction<{
      id: string,
      status: TaskStatus
    }>) {
      const task = state.items.find((t) => t.id === action.payload.id);
      if(task) {
        task.status = action.payload.status;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Произошла ошибка';
      })
      .addCase(addTasks.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(editTask.fulfilled, (state, action) => {
        const index = state.items.findIndex((t) => t.id === action.payload.id);
        if(index !== -1) {
          state.items[index]= action.payload;
        }
      })
      .addCase(removeTask.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t.id !== action.payload);
      });
  },
});

export const {
  setSearchFilter,
  setPriorityFilter,
  setAssigneeFilter,
  resetFilter,
  optimisticMoveTask
} = tasksSlise.actions;

export default tasksSlise.reducer;
