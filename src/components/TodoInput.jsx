import { useState } from 'react'

export default function TodoInput({ onAdd }) {
  const [inputVal, setInputVal] = useState('')

  const handleSubmit = () => {
    if (!inputVal.trim()) return alert('请输入任务内容！')
    onAdd(inputVal.trim())
    setInputVal('')
  }

  return (
    <div className="flex gap-2 mb-4">
      <input 
        type="text" 
        value={inputVal}
        onChange={(e) => setInputVal(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
        placeholder="输入任务后按回车..."
        className="flex-1 px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sky-500 transition-colors"
      />
      <button 
        onClick={handleSubmit}
        className="px-4 py-2 bg-sky-500 hover:bg-sky-400 active:scale-95 text-slate-950 font-semibold text-sm rounded-lg transition-all cursor-pointer"
      >
        添加
      </button>
    </div>
  )
}