import { useState, useEffect } from 'react'

export default function QuoteBanner() {
  const [quote, setQuote] = useState('正在连接云端灵感...')
  const [author, setAuthor] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchQuote()
  }, [])

  const fetchQuote = async () => {
    setLoading(true)
    try {
      const res = await fetch('https://v1.hitokoto.cn')
      const data = await res.json()
      setQuote(data.hitokoto)
      setAuthor(data.from || '佚名')
    } catch (err) {
      setQuote('保持专注，高效完成今日事项。')
      setAuthor('系统提示')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-slate-900/80 border-l-4 border-sky-400 p-3.5 rounded-r-lg mb-4 text-xs leading-relaxed">
      <p className={`italic mb-1 transition-opacity ${loading ? 'text-slate-500' : 'text-sky-300'}`}>
        “{quote}”
      </p>
      {author && (
        <div className="flex justify-between items-center text-slate-500">
          <span>—— {author}</span>
          <button 
            onClick={fetchQuote} 
            disabled={loading}
            className="hover:text-slate-300 underline cursor-pointer disabled:opacity-50"
          >
            {loading ? '加载中...' : '换一条'}
          </button>
        </div>
      )}
    </div>
  )
}