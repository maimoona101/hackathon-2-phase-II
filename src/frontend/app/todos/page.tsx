'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '../../lib/auth';
import TodoItem from '../../components/todos/TodoItem';
import CreateTodoForm from '../../components/todos/CreateTodoForm';
import TodoFilter from '../../components/todos/TodoFilter';
import TodoSorter from '../../components/todos/TodoSorter';
import { Todo } from '../../types/todo';
import { apiClient } from '../../lib/api';

const TodoPage = () => {
  const { isAuthenticated } = useAuth();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  useEffect(() => {
    if (isAuthenticated) {
      fetchTodos();
    }
  }, [isAuthenticated, statusFilter, sortBy, sortOrder]);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const data = await apiClient.getTodos(statusFilter !== 'all' ? statusFilter : undefined);
      setTodos(data);
    } catch (error) {
      console.error('Failed to fetch todos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTodo = async (title: string, description?: string, priority: string = 'medium') => {
    try {
      const newTodo = await apiClient.createTodo(title, description, priority);
      setTodos([newTodo, ...todos]);
    } catch (error) {
      console.error('Failed to create todo:', error);
    }
  };

  const handleUpdateTodo = async (id: string, updates: Partial<Todo>) => {
    try {
      const updatedTodo = await apiClient.updateTodo(id, updates);
      setTodos(todos.map(todo => todo.id === id ? updatedTodo : todo));
    } catch (error) {
      console.error('Failed to update todo:', error);
    }
  };

  const handleDeleteTodo = async (id: string) => {
    try {
      await apiClient.deleteTodo(id);
      setTodos(todos.filter(todo => todo.id !== id));
    } catch (error) {
      console.error('Failed to delete todo:', error);
    }
  };

  if (!isAuthenticated) {
    return <div>Please log in to access your todos.</div>;
  }

  if (loading) {
    return <div>Loading todos...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">My Todos</h1>

      <CreateTodoForm onCreate={handleCreateTodo} />

      <div className="mb-6">
        <TodoFilter status={statusFilter} onStatusChange={setStatusFilter} />
        <TodoSorter
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSortChange={(newSortBy, newSortOrder) => {
            setSortBy(newSortBy);
            setSortOrder(newSortOrder);
          }}
        />
      </div>

      <div>
        {todos.length === 0 ? (
          <p className="text-gray-500">No todos found. Create one above!</p>
        ) : (
          todos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onUpdate={handleUpdateTodo}
              onDelete={handleDeleteTodo}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default TodoPage;