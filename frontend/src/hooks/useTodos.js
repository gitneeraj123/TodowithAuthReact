import { useState, useEffect, useCallback } from 'react';
import API from '../api/axios';

export function useTodos() {
  const [todos, setTodos]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await API.get('/todos');
      setTodos(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch todos');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchTodos(); }, [fetchTodos]);

  const addTodo = async (todoData) => {
    const { data } = await API.post('/todos', todoData);
    setTodos((prev) => [data, ...prev]);
  };

  const updateTodo = async (id, updates) => {
    const { data } = await API.put(`/todos/${id}`, updates);
    setTodos((prev) => prev.map((t) => (t._id === id ? data : t)));
  };

  const deleteTodo = async (id) => {
    await API.delete(`/todos/${id}`);
    setTodos((prev) => prev.filter((t) => t._id !== id));
  };

  const toggleComplete = (id, completed) => updateTodo(id, { completed: !completed });

  return { todos, loading, error, addTodo, updateTodo, deleteTodo, toggleComplete };
}