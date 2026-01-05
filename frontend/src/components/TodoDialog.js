'use client';

import { useState } from 'react';
import styles from '../styles/todos.module.scss';

export function TodoDialog({ onClose, onSave, initialData }) {
  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [completed, setCompleted] = useState(initialData?.completed || false);
 
  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ title, description, completed });
    onClose();
  };

  return (
    <div className={styles.dialogOverlay}>
      <div className={`${styles.card} ${styles.dialogCard}`}>
        <h2 className={styles.dialogTitle}>{initialData ? 'Edit Todo' : 'New Todo'}</h2>
        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label>Title</label>
            <input 
              type="text" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label>Description</label>
            <textarea 
              value={description} 
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className={styles.formGroup}>
            <label>Status</label>
            <select
              value={completed ? 'true' : 'false'}
              onChange={(e) => setCompleted(e.target.value === 'true')}
            >
              <option value="false">Pending</option>
              <option value="true">Completed</option>
            </select>
          </div>
          <div className={styles.dialogActions}>
            <button type="button" onClick={onClose} className={styles.cancel}>Cancel</button>
            <button type="submit" className={styles.save}>Save</button>
          </div>
        </form>
      </div>
    </div>
  );
}
