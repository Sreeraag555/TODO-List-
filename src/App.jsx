import styles from "./App.module.css";
import AddTodoHeading from "./components/AddTodoHeading";
import AddTodo from "./components/AddTodo";
import WelcomeMsg from "./components/WelcomeMsg";
import TodoItems from "./components/TodoItems";
import { useState } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const addNewTodo = ({ todoName, todoDate }) => {
    setTodos([...todos, { name: todoName, date: todoDate,id: Date.now() }]);
  };
  const deleteTodo = (id) => {
    const updatedTodos = todos.filter((todo) => todo.id !== id);
    setTodos(updatedTodos);
  };
  return (
    <div className={styles.container}>
      <AddTodoHeading />
      <AddTodo addNewTodo={addNewTodo} />
      {todos.length === 0 && <WelcomeMsg />}
      <TodoItems todoList={todos} onDeleteClick={deleteTodo} />
    </div>
  );
}

export default App;
