function Counter({ count, increment, decrement, reset }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg text-center w-full max-w-sm">

      <h1 className="text-3xl font-bold mb-4 text-gray-800 dark:text-white">
        Counter App
      </h1>

      <div className="text-5xl font-semibold mb-6 text-blue-600 dark:text-blue-400">
        {count}
      </div>

      <div className="flex gap-4 justify-center">
        <button
          onClick={increment}
          className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
        >
          Increment
        </button>

        <button
          onClick={decrement}
          className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
        >
          Decrement
        </button>

        <button
          onClick={reset}
          className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
        >
          Reset
        </button>
      </div>

    </div>
  );
}

export default Counter;
