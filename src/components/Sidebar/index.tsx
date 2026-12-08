import styles from './styles.module.css';
import { NavLink } from 'react-router-dom';

export function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <nav>
        <ul>
          <li>
            <NavLink to="/" className={({ isActive }) => isActive ? styles.active : ''}>Главная</NavLink>
          </li>
          <li>
            <NavLink to="/cart" className={({ isActive }) => isActive ? styles.active : ''}>Корзина</NavLink>
          </li>
          <li>
            <NavLink to="/orders" className={({ isActive }) => isActive ? styles.active : ''}>Заказы</NavLink>
          </li>
          <li>
            <NavLink to="/settings" className={({ isActive }) => isActive ? styles.active : ''}>Настройки</NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  );
};