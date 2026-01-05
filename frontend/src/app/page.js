import { TodoProvider } from '../context/TodoContext';
import { TodoList } from '../components/TodoList';
import styles from "../styles/todos.module.scss";

export default function Home() {
  return (
    <TodoProvider>
      <main className={styles.main}>
        <h1 className={styles.title}>To-Do List</h1>
        <TodoList />
      </main>
    </TodoProvider>
  );
}
