import { useState } from "react";
import Navbar from "./components/Navbar";
import Counter from "./components/Counter";

function App() {
  // Global UI state
  const [darkMode, setDarkMode] = useState(false);

  // Counter state
  const [count, setCount] = useState(0);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors">

        {/* Navbar */}
        <Navbar
          darkMode={darkMode}
          toggleDarkMode={() => setDarkMode(prev => !prev)}
        />

        {/* Main Content */}
        <div className="flex items-center justify-center p-8">
          <Counter
            count={count}
            increment={() => setCount(count + 1)}
            decrement={() => setCount(count - 1)}
            reset={() => setCount(0)}
          />
        </div>

      </div>
    </div>
  );
}

export default App;
