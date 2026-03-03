import { useState } from 'react';

const PRIORITY_STYLES = {
  high:   'bg-red-100 text-red-600',
  medium: 'bg-yellow-100 text-yellow-600',
  low:    'bg-green-100 text-green-600',
};

export default function TodoCard({ todo, onToggle, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDesc, setEditDesc]   = useState(todo.description);

  const handleSave = async () => {
    await onUpdate(todo._id, { title: editTitle, description: editDesc });
    setIsEditing(false);
  };

  return (
    <div className={`bg-white rounded-2xl shadow p-4 space-y-2 border-l-4 transition-all ${
      todo.completed ? 'border-green-400 opacity-70' : 'border-indigo-400'}`}>
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <input type="checkbox" checked={todo.completed}
          onChange={() => onToggle(todo._id, todo.completed)}
          className="mt-1 w-4 h-4 accent-indigo-600 cursor-pointer"
        />
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <div className="space-y-2">
              <input value={editTitle} onChange={(e) => setEditTitle(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-1 text-sm outline-none focus:ring-2 focus:ring-indigo-300"/>
              <textarea value={editDesc} onChange={(e) => setEditDesc(e.target.value)}
                rows={2} className="w-full border border-gray-200 rounded-lg px-3 py-1 text-sm outline-none focus:ring-2 focus:ring-indigo-300 resize-none"/>
              <div className="flex gap-2">
                <button onClick={handleSave} className="bg-indigo-600 text-white px-3 py-1 rounded-lg text-xs font-semibold hover:bg-indigo-700">Save</button>
                <button onClick={() => setIsEditing(false)} className="bg-gray-100 text-gray-600 px-3 py-1 rounded-lg text-xs font-semibold hover:bg-gray-200">Cancel</button>
              </div>
            </div>
          ) : (
            <>
              <p className={`font-semibold text-gray-800 ${todo.completed ? 'line-through text-gray-400' : ''}`}>
                {todo.title}
              </p>
              {todo.description && (
                <p className="text-xs text-gray-500 mt-0.5">{todo.description}</p>
              )}
            </>
          )}
        </div>
        {/* Actions */}
        {!isEditing && (
          <div className="flex gap-1 shrink-0">
            <button onClick={() => setIsEditing(true)}
              className="p-1.5 rounded-lg text-gray-400 hover:bg-indigo-50 hover:text-indigo-600 transition text-sm">✏️</button>
            <button onClick={() => onDelete(todo._id)}
              className="p-1.5 rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-500 transition text-sm">🗑️</button>
          </div>
        )}
      </div>
      {/* Priority badge */}
      <div className="pl-7">
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${PRIORITY_STYLES[todo.priority]}`}>
          {todo.priority}
        </span>
        <span className="text-xs text-gray-400 ml-2">
          {new Date(todo.createdAt).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
}