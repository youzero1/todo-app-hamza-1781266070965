import { useState } from 'react';
import { Check, Trash2, Pencil, X, Save } from 'lucide-react';
import clsx from 'clsx';
import type { Todo } from '@/types';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  const saveEdit = () => {
    const trimmed = draft.trim();
    if (trimmed) {
      onEdit(todo.id, trimmed);
    }
    setEditing(false);
  };

  const cancelEdit = () => {
    setDraft(todo.text);
    setEditing(false);
  };

  return (
    <li className="group flex items-center gap-3 px-4 py-3 bg-white/80 backdrop-blur rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
      <button
        onClick={() => onToggle(todo.id)}
        className={clsx(
          'flex items-center justify-center w-6 h-6 rounded-full border-2 shrink-0 transition-colors',
          todo.completed
            ? 'bg-brand border-brand text-white'
            : 'border-slate-300 hover:border-brand'
        )}
        aria-label={todo.completed ? 'Mark incomplete' : 'Mark complete'}
      >
        {todo.completed && <Check size={14} strokeWidth={3} />}
      </button>

      {editing ? (
        <input
          type="text"
          value={draft}
          autoFocus
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDraft(e.target.value)}
          onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
            if (e.key === 'Enter') saveEdit();
            if (e.key === 'Escape') cancelEdit();
          }}
          className="flex-1 px-2 py-1 rounded border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand text-slate-800"
        />
      ) : (
        <span
          className={clsx(
            'flex-1 text-slate-800 break-words',
            todo.completed && 'line-through text-slate-400'
          )}
        >
          {todo.text}
        </span>
      )}

      <div className="flex items-center gap-1 opacity-70 group-hover:opacity-100 transition-opacity">
        {editing ? (
          <>
            <button
              onClick={saveEdit}
              className="p-1.5 rounded-lg hover:bg-emerald-50 text-emerald-600"
              aria-label="Save"
            >
              <Save size={16} />
            </button>
            <button
              onClick={cancelEdit}
              className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"
              aria-label="Cancel"
            >
              <X size={16} />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setEditing(true)}
              className="p-1.5 rounded-lg hover:bg-indigo-50 text-indigo-600"
              aria-label="Edit"
            >
              <Pencil size={16} />
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="p-1.5 rounded-lg hover:bg-red-50 text-red-500"
              aria-label="Delete"
            >
              <Trash2 size={16} />
            </button>
          </>
        )}
      </div>
    </li>
  );
}
