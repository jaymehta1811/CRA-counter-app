function Navbar({ darkMode, toggleDarkMode }) {
  return (
    <header className="w-full bg-white dark:bg-gray-800 shadow-md">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Left: Logo + App Name */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-md"></div>
          <span className="text-xl font-semibold text-gray-800 dark:text-white">
            CounterApp
          </span>
        </div>

        {/* Right: Theme Toggle */}
        <button
          onClick={toggleDarkMode}
          className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white transition"
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>

      </div>
    </header>
  );
}

export default Navbar;
