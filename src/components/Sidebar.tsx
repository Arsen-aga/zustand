import styles from './Sidebar.module.css';
import { Link } from 'react-router-dom';

export function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <nav>
        <ul>
          <li>
            <Link to="/">Главная</Link>
          </li>
          <li>
            <Link to="/orders">Заказы</Link>
          </li>
          <li>
            <Link to="/cart">Корзина</Link>
          </li>
          <li>
            <Link to="/settings">Настройки</Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
};