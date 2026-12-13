import { NavLink } from "react-router-dom";
import { BarChart3, Kanban } from "lucide-react";
import './Header.scss';

export const Header = () => {
  return (
    <header className="app-header">
      <div className="app-header__container">
        <NavLink to="/" className="app-header__logo">
          <Kanban size={24} aria-hidden="true" />
          <span>TaskFlow</span>
        </NavLink>

        <nav className="app-header__nav" aria-label="Основная навигация">
          <NavLink to="/" end className={
            ({ isActive }) =>
              `app-header__link ${isActive ? 'app-header__link--active' : ''}`
          }>
            <Kanban size={16} aria-hidden="true" />
            <span>Доска</span>
          </NavLink>

          <NavLink to="/analytics" className={
            ({ isActive }) =>
              `app-header__link ${isActive ? 'app-header__link--active' : ''}`
          }>
            <BarChart3 size={16} aria-hidden="true" />
            <span>Аналитика</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
};