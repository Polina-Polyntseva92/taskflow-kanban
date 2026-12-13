import { useEffect } from "react";
import { AlertCircle, CheckCircle2, Clock, ListTodo } from "lucide-react";
import {
  selectAllTasks,
  selectTasksAnalytics,
  selectTasksLoading
} from "../../features/tasks/tasksSelectors";
import { fetchTasks } from "../../features/tasks/tasksSlice";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import './AnalyticsPage.scss';

export const AnalyticsPage = () => {
  const dispatch = useAppDispatch();
  const tasks = useAppSelector(selectAllTasks);
  const analytics = useAppSelector(selectTasksAnalytics);
  const loading = useAppSelector(selectTasksLoading);

  useEffect(() => {
    if (tasks.length === 0) dispatch(fetchTasks());
  }, [dispatch, tasks.length]);


  if (loading && tasks.length === 0) {
    return (
      <div className="analytics-page__loading" role="status">
        Загрузка аналитики...
      </div>
    );
  }

  return (
    <div className="analytics-page">
      <h1 className="analytics-page__title">Аналитика проекта</h1>

      <div className="analytics-page__grid">
        <article className="stat-card">
          <div className="stat-card__header">
            <span className="stat-card__label">Всего задач</span>
            <ListTodo className="stat-card__icon" size={20} aria-hidden="true" />
          </div>
          <p className="stat-card__value">{analytics.total}</p>
        </article>

        <article className="stat-card">
          <div className="stat-card__header">
            <span className="stat-card__label">В работе</span>
            <Clock
              className="stat-card__icon stat-card__icon--warning"
              size={20}
              aria-hidden="true"
            />
          </div>
          <p className="stat-card__value">{analytics.byStatus['in-progress']}</p>
        </article>

        <article className="stat-card">
          <div className="stat-card__header">
            <span className="stat-card__label">Выполнено</span>
            <CheckCircle2
              className="stat-card__icon stat-card__icon--success"
              size={20}
              aria-hidden="true"
            />
          </div>
          <p className="stat-card__value">{analytics.byStatus.done}</p>
        </article>

        <article className="stat-card">
          <div className="stat-card__header">
            <span className="stat-card__label">Высокий приоритет</span>
            <AlertCircle
              className="stat-card__icon stat-card__icon--danger"
              size={20}
              aria-hidden="true"
            />
          </div>
          <p className="stat-card__value">{analytics.highPriorityCount}</p>
        </article>
      </div>

      <section
        className="analytics-page__progress-card"
        aria-label="Общий прогресс выполнения"
      >
        <div className="analytics-page__progress-header">
          <h2 className="analytics-page__progress-title">Прогресс выполнения</h2>
          <span className="analytics-page__progress-percent">
            {analytics.completionRate}%
          </span>
        </div>

        <div
          className="analytics-page__progress-track"
          role="progressbar"
          aria-valuenow={analytics.completionRate}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Процент выполнения задач"
        >
          <div
            className="analytics-page__progress-fill"
            style={{ width: `${analytics.completionRate}` }}
          />
        </div>

        <p className="analytics-page__progress-hint">
          Выполнено {analytics.byStatus.done} из {analytics.total} задач (ожидают:{' '}{analytics.byStatus.todo})
        </p>
      </section>
    </div>
  );
};