import TodoListItem from "./components/TodoListItem";
import { useState } from "react";
const getIntialTodos = () => {
  const savedTodos = localStorage.getItem("todos");
  if (savedTodos) {
    return JSON.parse(savedTodos);
  } else {
    return [];
  }
};

function App() {
  // use state is like a placeholder or default value
  const [Title, setTitle] = useState("Hi");
  const [todos, SetTodos] = useState(() => getIntialTodos());
  const [isEditing, setIsEditing] = useState(null);

  const addTodo = () => {
    if (Title.trim() === "") return;

    if (isEditing) {
      const updatedTodos = todos.map((todo) =>
        todo.id === isEditing ? { ...todo, title: Title } : todo
      );
      SetTodos(updatedTodos);
      localStorage.setItem("todos", JSON.stringify(updatedTodos));
      setIsEditing(null);
      setTitle("");
      return;
    }

    const newTodo = { id: Date.now(), title: Title.trim() };

    setTitle("");
    SetTodos((prev) => [...prev, newTodo]);

    localStorage.setItem("todos", JSON.stringify([...todos, newTodo]));
    setTitle("");
  };

  const deleteHandler = (id) => {
    const updatedTodos = todos.filter((todo) => todo.id !== id);
    SetTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  };

  const editHandler = (id, title) => {
    setTitle(title);

    setIsEditing(id);
  };

  return (
    <>
      <div className="flex flex-col items-center   mt-10 space-y-10">
        {/* input and button div */}
        <div className="space-x-3">
          <input
            type="text"
            className="border border-blue-300 w-[360px] h-8 rounded-lg pl-3 placeholder:text-blue-400"
            placeholder="Input Title"
            value={Title}
            onChange={(e) => {
              setTitle(e.target.value);
            }}
          />
          <button
            onClick={() => addTodo()}
            type="button"
            className="border w-16 h-8 bg-blue-400 text-white rounded-lg"
          >
            {isEditing ? "Update" : "Add"}
          </button>
        </div>
        {/* to do list */}
        <div className="space-y-3">
          <h1 className="text-blue-400">
            <u className="flex justify-center font-bold text-2xl">To Do List</u>
          </h1>
        </div>
        <div className="space-y-2">
          {todos.map((data) => (
            <TodoListItem
              title={data.title}
              key={data.id}
              deleteHandler={() => deleteHandler(data.id)}
              editHandler={() => editHandler(data.id, data.title)}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
