'use client';

import { useState, useEffect, useCallback } from 'react';
import * as todoService from '../services/todoService';

export function useTodos() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await todoService.getAll();
      setTodos(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const addTodo = async (todo) => {
    try {
      const newTodo = await todoService.create(todo);
      setTodos(prev => [newTodo, ...prev]);
      return newTodo;
    } catch (err) {
      setError('Failed to add todo');
      throw err;
    }
  };

  const updateTodo = async (id, updates) => {
    try {
      const updated = await todoService.update(id, updates);
      setTodos(prev => prev.map(t => t.id === id ? updated : t));
      return updated;
    } catch (err) {
      setError('Failed to update todo');
      throw err;
    }
  };

  const toggleTodo = (id, completed) => updateTodo(id, { completed });

  const deleteTodo = async (id) => {
    try {
      await todoService.remove(id);
      setTodos(prev => prev.filter(t => t.id !== id));
    } catch (err) {
      setError('Failed to delete todo');
      throw err;
    }
  };

  return {
    todos,
    loading,
    error,
    addTodo,
    updateTodo,
    toggleTodo,
    deleteTodo,
    refresh: fetchTodos
  };
}
