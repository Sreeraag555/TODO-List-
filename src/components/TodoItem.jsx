import "bootstrap/dist/css/bootstrap.min.css";
import styles from "./TodoItem.module.css"; 
const TodoItem = ({ item ,onDeleteClick}) => {
  return (
    <div className={styles.itemContainer}>
      <h3>{item.name}</h3>
      <p>{item.date}</p>
      <button type="button" className="btn btn-outline-danger" onClick = {() => onDeleteClick(item.id)}>
        Delete
      </button>
    </div>
  );
};

export default TodoItem;
