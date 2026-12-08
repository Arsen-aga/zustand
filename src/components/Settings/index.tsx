import { useTheme } from "../../store/selectors"; 
import useSettingsStore from "../../store/slices/settings";

const Settings = () => {

  const theme = useTheme();
  const toggleTheme = useSettingsStore((state) => state.toggleTheme);



  return (
    <div className="container">
      <h1>Настройки</h1>
      <button onClick={toggleTheme}>
        {theme === "light" ? "Светлая тема" : "Тёмная тема"}
      </button>
    </div>
  );
};

export default Settings;
