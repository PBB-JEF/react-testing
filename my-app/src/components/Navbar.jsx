import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { MoonIcon, SunIcon } from "@heroicons/react/24/solid";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <div className="flex gap-4">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/about" className="hover:underline">About</Link>
        <Link to="/tasks" className="hover:underline">Tasks</Link>
        <Link to="/public" className="hover:underline">Public</Link>
      </div>
      <button
        onClick={toggleTheme}
        className="flex items-center gap-2 bg-white text-blue-600 px-3 py-1 rounded hover:bg-gray-200 transition-all duration-300"
      >
        {theme === "dark" ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-5 h-5" />}
        {theme === "dark" ? "Light Mode" : "Dark Mode"}
      </button>
    </nav>
  );
}

