import { useAppDispatch, useAppSelector } from "./App/hooks";
import { toggleTheme } from "./features/theme/themeSlice";
import { selectTheme } from "./features/theme/themeSlice";

function App() {
  const dispatch = useAppDispatch();
  const theme = useAppSelector(selectTheme);

  const backgroundColor = theme === "light" ? "#ffffff" : "#1e1e1e";
  const textColor = theme === "light" ? "#000000" : "#ffffff";

  return (
    <div
      className="App"
      style={{
        backgroundColor,
        color: textColor,
        minHeight: "100vh",
        padding: "40px",
        transition: "0.3s",
      }}
    >
      <h1>Redux Theme Switcher</h1>

      <button onClick={() => dispatch(toggleTheme())}>
        Toggle Theme
      </button>
    </div>
  );
}

export default App;