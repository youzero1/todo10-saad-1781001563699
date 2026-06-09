import { Trash2 } from 'lucide-react';

type TodoFooterProps = {
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
};

export default function TodoFooter({ activeCount, completedCount, onClearCompleted }: TodoFooterProps) {
  return (
    <div className="flex items-center justify-between px-5 py-3 border-t border-gray-100 bg-gray-50 text-xs text-gray-400">
      <span>
        <strong className="text-gray-600 font-semibold">{activeCount}</strong> task{activeCount !== 1 ? 's' : ''} remaining
      </span>
      {completedCount > 0 && (
        <button
          onClick={onClearCompleted}
          className="flex items-center gap-1 hover:text-red-500 transition-colors font-medium"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Clear completed ({completedCount})
        </button>
      )}
    </div>
  );
}
