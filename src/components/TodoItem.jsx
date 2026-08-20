export default function TodoItem({ todo, index, onToggle, onDelete }) {
  return (
    <li className="flex items-center justify-between py-2.5 border-b border-slate-800/80 group">
      <div 
        onClick={() => onToggle(index)}
        className="flex items-center gap-3 cursor-pointer select-none flex-1 pr-2"
      >
        <input 
          type="checkbox" 
          checked={todo.completed} 
          readOnly 
          className="w-4 h-4 rounded border-slate-700 text-sky-500 focus:ring-0 cursor-pointer"
        />
        <span className={`text-sm transition-colors ${todo.completed ? 'line-through text-slate-500' : 'text-slate-200'}`}>
          {todo.text}
        </span>
      </div>
      <button 
        onClick={() => onDelete(index)}
        className="text-xs px-2.5 py-1 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white rounded transition-colors cursor-pointer"
      >
        删除
      </button>
    </li>
  )
}