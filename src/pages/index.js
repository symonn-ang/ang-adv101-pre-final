"use client";

import { useState } from "react";

export default function Home() {
  // DEFAULT TODO LIST 👇
  const [tasks, setTasks] = useState([
    { text: "Finish homework", completed: false },
    { text: "Clean room", completed: true },
    { text: "Buy groceries", completed: false },
    { text: "Walk the dog", completed: false },
  ]);

  const [input, setInput] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);
  const [editText, setEditText] = useState("");

  const [filter, setFilter] = useState("all"); 
  const [search, setSearch] = useState("");

  // CREATE
  const addTask = () => {
    if (input.trim() === "") return;
    setTasks([...tasks, { text: input, completed: false }]);
    setInput("");
  };

  // DELETE
  const deleteTask = (i) => {
    setTasks(tasks.filter((_, index) => index !== i));
  };

  // EDIT
  const startEditing = (i) => {
    setEditingIndex(i);
    setEditText(tasks[i].text);
  };

  const saveEdit = () => {
    if (editText.trim() === "") return;
    const updated = [...tasks];
    updated[editingIndex].text = editText;
    setTasks(updated);
    setEditingIndex(null);
    setEditText("");
  };

  // COMPLETE / UNDO
  const toggleComplete = (i) => {
    const updated = [...tasks];
    updated[i].completed = !updated[i].completed;
    setTasks(updated);
  };

  // FILTER + SEARCH
  const filteredTasks = tasks
    .filter((task) => {
      if (filter === "todo") return !task.completed;
      if (filter === "completed") return task.completed;
      return true;
    })
    .filter((task) =>
      task.text.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <main>
      <h1>To-Do App</h1>

      {/* Input */}
      <div>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a task..."
        />
        <button onClick={addTask}>Add</button>
      </div>

      {/* Search */}
      <div className="mt-4">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search tasks..."
          className="w-full"
        />
      </div>

      {/* Filter Tabs */}
      <div className="mt-4 flex gap-2">
        <button
          onClick={() => setFilter("all")}
          className={filter === "all" ? "bg-blue-600" : "bg-gray-600"}
        >
          All
        </button>

        <button
          onClick={() => setFilter("todo")}
          className={filter === "todo" ? "bg-blue-600" : "bg-gray-600"}
        >
          To Do
        </button>

        <button
          onClick={() => setFilter("completed")}
          className={filter === "completed" ? "bg-blue-600" : "bg-gray-600"}
        >
          Completed
        </button>
      </div>

      {/* Task List */}
      <ul className="mt-4">
        {filteredTasks.map((task, index) => (
          <li key={index}>
            {editingIndex === index ? (
              <>
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="w-2/3"
                />
                <button onClick={saveEdit}>Save</button>
                <button onClick={() => setEditingIndex(null)}>Cancel</button>
              </>
            ) : (
              <>
                <div
                  style={{
                    textDecoration: task.completed ? "line-through" : "none",
                  }}
                >
                  {task.text}
                </div>

                <div className="flex items-center">
                  <button onClick={() => toggleComplete(index)}>
                    {task.completed ? "Undo" : "Done"}
                  </button>

                  <button onClick={() => startEditing(index)}>Edit</button>

                  <button onClick={() => deleteTask(index)}>Delete</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}
