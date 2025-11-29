import styles from "./TodoItems.module.css";
import TodoItem from "./TodoItem.jsx";

const TodoItems = ({ todoList,onDeleteClick }) => {
  return (
    <div className={styles.itemContainer}>
      {todoList.map((todo) => (
        <TodoItem item={todo} onDeleteClick = {onDeleteClick}/>
      ))}
    </div>
  );
};

export default TodoItems;
