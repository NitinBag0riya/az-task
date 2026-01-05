import { API_BASE_URL } from '../../../utils/constants';
import styles from '../../../styles/todos.module.scss';
import Link from 'next/link';

async function getTodo(id) {
  const res = await fetch(`${API_BASE_URL}/${id}`, { cache: 'no-store' });
  
  if (!res.ok) {
    throw new Error('Failed to fetch todo');
  }
  
  return res.json();
}

export default async function TodoPage({ params }) {
  const { id } = await params;
  let todo;
  
  try {
    todo = await getTodo(id);
  } catch (error) {
    return (
      <main className={styles.main}>
        <div className={styles.card}>
          <h2>Error</h2>
          <p>Todo not found or failed to load.</p>
          <Link href="/" className={styles.backLink}>
            Back to List
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Todo Details</h1>
      <div className={`${styles.card} ${styles.detailCard}`}>
        <h2 className={styles.detailTitle}>{todo.title}</h2>
        <div className={`${styles.status} ${styles.wrapper}`}>
          <span className={`${styles.status} ${todo.completed ? styles.completed : styles.pending}`}>
            {todo.completed ? 'Completed' : 'Pending'}
          </span>
        </div>
        <div className={styles.detailDescription}>
          {todo.description}
        </div>
        <div className={styles.meta}>
          <p className={styles.info}>Created At: {new Date(todo.createdAt).toLocaleString()}</p>
          <p className={styles.info}>ID: {todo.id}</p>
        </div>
        <Link href="/" className={styles.backLink}>
          Back to List
        </Link>
      </div>
    </main>
  );
}
