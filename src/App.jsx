import { useState, useEffect } from "react";

export default function App() {
  const [title, setTitle] = useState("");
  const [tasks, setTasks] = useState(() => {
    const storedTasks = localStorage.getItem("tasks");
    return storedTasks ? JSON.parse(storedTasks) : [];
  });
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function handleDelete(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id));

    setToast("Task removed");
    setTimeout(() => setToast(""), 2000);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (title.trim() === "") {
      setError("Title is required");
      return;
    }

    const newTask = {
      id: Date.now(),
      title: title,
      completed: false,
      createdAt: new Date().toLocaleString(),
    };

    setTasks((prev) => [...prev, newTask]);

    setTitle("");
    setError("");

    setToast("Task created successfully");
    setTimeout(() => setToast(""), 2000);
  }

  return (
    <div className="min-h-screen bg-zinc-900 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-zinc-800 p-6 rounded-xl shadow-xl flex flex-col gap-6">

        <h1 className="text-center text-3xl font-bold">
          Task Manager
        </h1>

        <form onSubmit={handleSubmit} className="flex gap-3 flex-wrap">
          <input
            type="text"
            placeholder="Enter task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 px-4 py-2 rounded-xl text-white font-bold text-xl border-2 border-gray-500"
          />

          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 px-6 py-2 rounded font-bold cursor-pointer"
          >
            Add
          </button>
        </form>

        {error && (
          <p className="text-red-500 font-bold text-center tracking-widest">
            {error}
          </p>
        )}

        {tasks.length === 0 && (
          <p className="text-center text-zinc-300 text-lg font-bold">
            No tasks yet. Create one above.
          </p>
        )}

        <div className="grid gap-3 sm:grid-cols-2">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="bg-zinc-700 p-4 rounded-lg flex flex-col gap-3 group"
            >
              <p className="font-semibold">{task.title}</p>
              <p className="text-sm text-zinc-400">
                {task.createdAt}
              </p>
              <button
                onClick={() => handleDelete(task.id)}
                className="
                  text-md text-gray-300 hover:text-red-400 font-body
                  transition-colors duration-200 flex items-center gap-1
                  sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer
                "
              >
                <span>✕</span> Remove
              </button>
            </div>
          ))}
        </div>

      </div>

      {toast && (
        <div className="fixed bottom-6 right-6 bg-green-500 text-black px-6 py-3 rounded-lg shadow-lg font-bold">
          {toast}
        </div>
      )}
    </div>
  );
}