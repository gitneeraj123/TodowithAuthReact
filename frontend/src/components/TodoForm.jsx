import { useState } from 'react';

export default function TodoForm({ onAdd }) {
  const [title, setTitle]           = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority]     = useState('medium');
  const [loading, setLoading]       = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setLoading(true);
    await onAdd({ title, description, priority });
    setTitle(''); setDescription(''); setPriority('medium');
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow p-5 space-y-3">
      <h2 className="font-bold text-gray-700 text-lg">Add New Task</h2>
      <input
        type="text" value={title} onChange={(e) => setTitle(e.target.value)}
        placeholder="Task title..." required
        className="w-full border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-300"
      />
      <textarea
        value={description} onChange={(e) => setDescription(e.target.value)}
        placeholder="Description (optional)..." rows={2}
        className="w-full border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-300 resize-none"
      />
      <div className="flex gap-3 items-center">
        <select value={priority} onChange={(e) => setPriority(e.target.value)}
          className="border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-300">
          <option value="low">🟢 Low</option>
          <option value="medium">🟡 Medium</option>
          <option value="high">🔴 High</option>
        </select>
        <button type="submit" disabled={loading}
          className="ml-auto bg-indigo-600 text-white px-5 py-2 rounded-xl text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50 transition">
          {loading ? 'Adding…' : '+ Add Task'}
        </button>
      </div>
    </form>
  );
}