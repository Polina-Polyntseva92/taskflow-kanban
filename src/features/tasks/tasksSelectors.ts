import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../../store/store";
import type { Task, TaskStatus } from "../../types/task";

export const selectAllTasks = (state: RootState): Task[] => state.tasks.items;
export const selectTaskFilters = (state: RootState) => state.tasks.filters;
export const selectTasksLoading = (state: RootState): boolean => state.tasks.loading;
export const selectTasksError = (state: RootState): string | null => state.tasks.error;

export const selectFilteredTasks = createSelector(
  [selectAllTasks, selectTaskFilters],
  (tasks, filters): Task[] => {
    const query = filters.search.trim().toLowerCase();

    return tasks.filter((task) => {
      const matchesQuery = 
        !query || 
        task.title.toLowerCase().includes(query) || 
        task.description.toLowerCase().includes((query));

      const matchesPriority = 
        filters.priority === 'all' ||
        task.priority === filters.priority;
      
      const matchesAssignee = 
        filters.assignee === 'all' ||
        task.assignee === filters.assignee;

      return matchesQuery && matchesPriority && matchesAssignee;
    });
  }
);

export const selectUniqueAssignees = createSelector(
  [selectAllTasks],
  (tasks): string[] => {
    const assignees = tasks
      .map((task) => task.assignee.trim())
      .filter((name): name is string => Boolean(name));

      return Array.from(new Set(assignees)).sort((a, b) => a.localeCompare(b, 'ru'));
  }
);

export interface TasksAnalitics {
  total: number;
  byStatus: Record<TaskStatus, number>;
  highPriorityCount: number;
  completionRate: number;
}

export const selectTasksAnalytics = createSelector(
  [selectAllTasks],
  (tasks): TasksAnalitics => {
    const byStatus: Record<TaskStatus, number> = {
      todo: 0,
      'in-progress': 0,
      done: 0,
    };

    let highPriorityCount = 0;

    for(const task of tasks) {
      byStatus[task.status] += 1
      if(task.priority === 'high') {
        highPriorityCount += 1;
      }
    }

    const total = tasks.length;
    const completionRate = 
      total > 0 ? Math.round((byStatus.done / total) * 100) : 0;

    return {
      total,
      byStatus,
      highPriorityCount,
      completionRate,
    };
  }
);