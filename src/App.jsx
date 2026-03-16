import { Provider } from "react-redux";
import { store } from "./store/store";
import { AppRouter } from "./routes/AppRouter";
import { useEffect } from "react";
import { getFromStorage } from "./utils/localStorage";

function AppInitializer({ children }) {
  useEffect(() => {
    // Aplicar tema guardado al iniciar
    const isDark = getFromStorage("darkMode", false);
    if (isDark) {
      document.documentElement.classList.add("dark");
    }
  }, []);

  return children;
}

function App() {
  return (
    <Provider store={store}>
      <AppInitializer>
        <AppRouter />
      </AppInitializer>
    </Provider>
  );
}

export default App;