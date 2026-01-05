'use client';

import styles from '../styles/todos.module.scss';

export function TodoItem({ todo, onToggle, onDelete, onEdit, onView }) {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <div className={styles.cardContent}>
          <h2>{todo.title}</h2>
          <p>{todo.description}</p>
        </div>
        <div className={styles.cardActions}>
          <button 
            onClick={() => onView(todo.id)}
            className={`${styles.iconButton} ${styles.view}`}
            title="View Details"
          >
            View
          </button>
          <button 
            onClick={() => onEdit(todo)}
            className={`${styles.iconButton} ${styles.edit}`}
            title="Edit"
          >
            Edit
          </button>
          <button 
            onClick={() => onDelete(todo.id)}
            className={`${styles.iconButton} ${styles.delete}`}
            title="Delete"
          >
            Delete
          </button>
        </div>
      </div>
      
      <div 
        className={`${styles.status} ${todo.completed ? styles.completed : styles.pending}`}
        onClick={() => onToggle(todo.id, !todo.completed)}
      >
        {todo.completed ? 'Completed' : 'Pending'}
      </div>
    </div>
  );
}
