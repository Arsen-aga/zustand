import { Outlet } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import styles from './App.module.css';
import { useTheme } from './store/selectors';
import { useEffect } from 'react';

const App = () => {
  const theme = useTheme();
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <div className={styles.app}>
      <Sidebar />
      <Outlet />
    </div>
  );
}

export default App;