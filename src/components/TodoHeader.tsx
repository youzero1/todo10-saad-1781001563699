import { CheckSquare } from 'lucide-react';

export default function TodoHeader() {
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="bg-indigo-500 rounded-xl p-2.5 shadow-lg shadow-indigo-200">
        <CheckSquare className="w-7 h-7 text-white" />
      </div>
      <div>
        <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight">todo10</h1>
        <p className="text-sm text-gray-500">Stay organised, stay productive</p>
      </div>
    </div>
  );
}
