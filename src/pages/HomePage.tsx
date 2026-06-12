import { useMemo, useState } from 'react';
import { CheckCircle2, ListTodo } from 'lucide-react';
import TodoInput from '@/components/TodoInput';
import TodoItem from '@/components/TodoItem';
import FilterBar from '@/components/FilterBar';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { uid } from '@/lib/utils';
import type { Todo, Filter } from '@/types';

export default function HomePage() {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos.v1', []);
  const [filter, setFilter] = useState<Filter>('all');

  const addTodo = (text: string) => {
    const next: Todo = {
      id: uid(),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    setTodos([next, ...todos]);
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const editTodo = (id: string, text: string) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, text } : t)));
  };

  const clearCompleted = () => {
    setTodos(todos.filter((t) => !t.completed));
  };

  const filtered = useMemo(() => {
    if (filter === 'active') return todos.filter((t) => !t.completed);
    if (filter === 'completed') return todos.filter((t) => t.completed);
    return todos;
  }, [todos, filter]);

  const remaining = todos.filter((t) => !t.completed).length;
  const completedCount = todos.length - remaining;

  return (
    <div className="min-h-full flex justify-center px-4 py-10 sm:py-16">
      <div className="w-full max-w-xl">
        <header className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 backdrop-blur border border-slate-200 text-sm text-slate-600 mb-4">
            <ListTodo size={14} className="text-brand" />
            <span>Stay organized</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight">
            My Todos
          </h1>
          <p className="text-slate-500 mt-2">
            A clean little task list — saved automatically in your browser.
          </p>
        </header>

        <TodoInput onAdd={addTodo} />

        <ul className="mt-6 flex flex-col gap-2">
          {filtered.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              onEdit={editTodo}
            />
          ))}
        </ul>

        {todos.length === 0 && (
          <div className="mt-10 flex flex-col items-center text-slate-400">
            <CheckCircle2 size={48} className="mb-2" />
            <p>No todos yet. Add your first task above!</p>
          </div>
        )}

        {todos.length > 0 && filtered.length === 0 && (
          <div className="mt-10 text-center text-slate-400">
            <p>Nothing here for this filter.</p>
          </div>
        )}

        {todos.length > 0 && (
          <FilterBar
            filter={filter}
            onChange={setFilter}
            remaining={remaining}
            completedCount={completedCount}
            onClearCompleted={clearCompleted}
          />
        )}

        <footer className="mt-12 text-center text-xs text-slate-400">
          Built with React + Vite + Tailwind
        </footer>
      </div>
    </div>
  );
}
