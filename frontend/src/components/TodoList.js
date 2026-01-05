'use client';

import { useTodoContext } from '../context/TodoContext';
import { useDialog } from '../hooks/useDialog';
import { TodoItem } from './TodoItem';
import { TodoDialog } from './TodoDialog';
import styles from '../styles/todos.module.scss';
import { useRouter } from 'next/navigation';

export function TodoList() {
  const { todos, loading, error, toggleTodo, deleteTodo, updateTodo, addTodo } = useTodoContext();
  const { isOpen, data: editingTodo, open, close } = useDialog();
  const router = useRouter();

  if (loading) return <p className={styles.loadingText} >Loading...</p>;
  if (error) return <p className={styles.errorText}>Error: {error}</p>;
  
  const handleSave = async (data) => {
    if (editingTodo) {
      await updateTodo(editingTodo.id, data);
    } else {
      await addTodo(data);
    }
  };

  const handleEdit = (todo) => {
    open(todo);
  };
  
  const handleView = (id) => {
    router.push(`/todos/${id}`);
  };

  if (!todos || todos.length === 0) {
    return (
      <div>
        <p className={styles.emptyText}>No todos found. Try adding some!</p>
        <button 
          onClick={() => open()}
          className={styles.addButton}
        >
          + Add First Todo
        </button>
        {isOpen && (
          <TodoDialog 
            onClose={close} 
            onSave={handleSave} 
            initialData={editingTodo}
          />
        )}
      </div>
    );
  }

  return (
    <>
      <button 
        onClick={() => open()}
        className={styles.addButton}
      >
        + Add New Todo
      </button>
      <div className={styles.grid}>
        {todos.map((todo) => (
          <TodoItem 
            key={todo.id} 
            todo={todo} 
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={() => handleEdit(todo)}
            onView={() => handleView(todo.id)}
          />
        ))}
      </div>
      {isOpen && (
        <TodoDialog 
          onClose={close} 
          onSave={handleSave} 
          initialData={editingTodo}
        />
      )}
    </>
  );
}
