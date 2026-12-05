import { Outlet } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import styles from './App.module.css';


const App = () => {
  return (
    <div className={styles.app}>
      <Sidebar />
      <Outlet />
    </div>
  );
}

export default App;