import { useState } from 'react';
import { useTodos } from '../hooks/useTodos';
import TodoForm from '../components/TodoForm';
import TodoCard from '../components/TodoCard';

const FILTERS = ['all', 'active', 'completed'];

export default function Dashboard() {
  const { todos, loading, error, addTodo, updateTodo, deleteTodo, toggleComplete } = useTodos();
  const [filter, setFilter]   = useState('all');
  const [search, setSearch]   = useState('');

  const filtered = todos
    .filter((t) => filter === 'all' ? true : filter === 'active' ? !t.completed : t.completed)
    .filter((t) => t.title.toLowerCase().includes(search.toLowerCase()));

  const stats = {
    total:     todos.length,
    completed: todos.filter((t) => t.completed).length,
    active:    todos.filter((t) => !t.completed).length,
  };

  return (
    <div className="min-h-screen bg-indigo-50">
      <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {[['Total', stats.total, 'bg-indigo-600'], ['Active', stats.active, 'bg-yellow-500'], ['Done', stats.completed, 'bg-green-500']].map(([label, count, bg]) => (
            <div key={label} className="bg-white rounded-2xl shadow p-4 text-center">
              <p className={`${bg} text-white text-2xl font-black w-12 h-12 rounded-2xl flex items-center justify-center mx-auto`}>{count}</p>
              <p className="text-gray-500 text-sm mt-2">{label}</p>
            </div>
          ))}
        </div>

        {/* Add todo */}
        <TodoForm onAdd={addTodo} />

        {/* Search + Filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="🔍 Search tasks..."
            className="flex-1 border border-gray-200 bg-white rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-300"/>
          <div className="flex gap-1 bg-white border border-gray-200 rounded-xl p-1">
            {FILTERS.map((f) => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition ${filter === f ? 'bg-indigo-600 text-white' : 'text-gray-500 hover:bg-gray-100'}`}>
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Todo list */}
        {loading && <p className="text-center text-gray-400 py-8">Loading tasks…</p>}
        {error   && <p className="text-center text-red-400 py-8">{error}</p>}
        {!loading && filtered.length === 0 && (
          <p className="text-center text-gray-400 py-8">No tasks found. Add one above!</p>
        )}
        <div className="space-y-3">
          {filtered.map((todo) => (
            <TodoCard key={todo._id} todo={todo}
              onToggle={toggleComplete} onDelete={deleteTodo} onUpdate={updateTodo}/>
          ))}
        </div>
      </div>
    </div>
  );
}