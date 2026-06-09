import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Priority } from '@/types';
import clsx from 'clsx';

type TodoInputProps = {
  onAdd: (text: string, priority: Priority) => void;
};

const priorities: { value: Priority; label: string; color: string }[] = [
  { value: 'low', label: 'Low', color: 'bg-green-100 text-green-700 ring-green-300' },
  { value: 'medium', label: 'Medium', color: 'bg-yellow-100 text-yellow-700 ring-yellow-300' },
  { value: 'high', label: 'High', color: 'bg-red-100 text-red-700 ring-red-300' },
];

export default function TodoInput({ onAdd }: TodoInputProps) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text, priority);
      setText('');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="p-5 border-b border-gray-100">
      <div className="flex gap-2 mb-3">
        {priorities.map((p) => (
          <button
            key={p.value}
            type="button"
            onClick={() => setPriority(p.value)}
            className={clsx(
              'flex-1 text-xs font-semibold py-1.5 rounded-lg ring-1 transition-all',
              priority === p.value
                ? clsx(p.color, 'ring-2 scale-105')
                : 'bg-gray-50 text-gray-400 ring-gray-200 hover:bg-gray-100'
            )}
          >
            {p.label}
          </button>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setText(e.target.value)}
          placeholder="Add a new task..."
          className="flex-1 rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
        />
        <button
          type="submit"
          className="bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl px-4 py-2.5 flex items-center gap-1.5 text-sm font-semibold shadow-md shadow-indigo-200 transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          Add
        </button>
      </div>
    </form>
  );
}
