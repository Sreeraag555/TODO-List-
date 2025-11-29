import "bootstrap/dist/css/bootstrap.min.css";
import StyleSheet from "./AddTodo.module.css";
import { useState } from "react";

const AddTodo = ({ addNewTodo }) => {
  const [todoName, setTodoName] = useState("");
  const handleTodoName = (e) => {
    setTodoName(e.target.value);
  };
  const [todoDate, setTodoDate] = useState("");
  const handleTodoDate = (e) => {
    setTodoDate(e.target.value);
  };
  const handleAddClicked = () => {
    if (todoName.trim() && todoDate) {
      addNewTodo({ todoName: todoName.trim(), todoDate });
      setTodoName("");
      setTodoDate("");
    }
  };
  return (
    <div className={StyleSheet.addTodoLine}>
      <input
        className={`form-control ${StyleSheet.input}`}
        type="text"
        value={todoName}
        placeholder="Enter a Task"
        onChange={handleTodoName}
      ></input>
      <input
        class={`form-control ${StyleSheet.date}`}
        type="date"
        value={todoDate}
        onChange={handleTodoDate}
      ></input>
      <button
        type="button"
        className={`btn btn-outline-success ${StyleSheet.button1}`}
        onClick={handleAddClicked}
      >
        AddTodo
      </button>
    </div>
  );
};

export default AddTodo;
