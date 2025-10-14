import "./styles.css";
import UseLocalStorge from "./useLocalStorge";
const Theme = () => {
  const [theme, setTheme] = UseLocalStorge("theme", "light");
  const handleTheme = () => {
    setTheme(theme === 'light' ? "dark" : "light");
  };
  console.log(theme)
  return (
    <div className={theme === "light" ? "light" : "dark"}>
      <h1>Hello World !</h1>
      <button onClick={handleTheme}>Change Theme</button>
    </div>
  );
};

export default Theme;
