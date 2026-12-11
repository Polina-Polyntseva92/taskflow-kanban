import { useId } from "react";
import { RotateCcw, Search } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import type { TaskFilters } from "../../types/task";
import { Button } from "../../components/Button/Button";
import { selectTaskFilters, selectUniqueAssignees } from "./tasksSelectors";
import {
  resetFilters,
  setAssigneeFilter,
  setPriorityFilter,
  setSearchFilter
} from "./tasksSlice";
import './TaskFiltersBar.scss';

export const TaskFiltersBar = () => {
  const dispatch = useAppDispatch();
  const filters = useAppSelector(selectTaskFilters);
  const assignees = useAppSelector(selectUniqueAssignees);
  const filterId = useId();

  const hasActiveFilters =
    Boolean(filters.search.trim()) ||
    filters.priority !== 'all' ||
    filters.assignee !== 'all';

  return (
    <div className="filters-bar" role="search" aria-label="Фильтрация задач">
      <div className="filters-bar__search">
        <label className="sr-only" htmlFor={`${filterId}-search`}>Поиск по задачам</label>
        <Search className="filters-bar__search-icon" size={16} aria-hidden="true" />
        <input
          className="filters-bar__input"
          id={`${filterId}-search`}
          type="search"
          placeholder="Поиск по названию или описанию..."
          value={filters.search}
          onChange={(e) => dispatch(setSearchFilter(e.target.value))}
        />
      </div>
      <div className="filters-bar__controls">
        <label className="sr-only" htmlFor={`${filterId}-priority`}>
          Фильтр по приоритету
        </label>
        <select
          className="filters-bar__select"
          id={`${filterId}-priority`}
          value={filters.priority}
          onChange={(e) => {
            dispatch(setPriorityFilter(e.target.value as TaskFilters['priority']))
          }}
        >
          <option value="all">Все приоритеты</option>
          <option value="high">Высокий</option>
          <option value="medium">Средний</option>
          <option value="low">Низкий</option>
        </select>

        <label className="sr-only" htmlFor={`${filterId}-assignees`}>
          Фильтр по исполнителю
        </label>
        <select
          className="filters-bar__select"
          id={`${filterId}-assignees`}
          value={filters.assignee}
          onChange={(e) => {
            dispatch(setAssigneeFilter(e.target.value))
          }}
        >
          <option value="all">Все исполнители</option>
          {assignees.map((assignee) => (
            <option key={assignee} value={assignee}>{assignee}</option>
          ))}
        </select>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => dispatch(resetFilters())}
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Сбросить</span>
          </Button>
        )}
      </div>
    </div>
  );
};
