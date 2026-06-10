import { useState } from 'react'
import { contentIdeas } from '../data/synthetic'
import { Copy, Check, TrendingUp, Sparkles } from 'lucide-react'

const formatColors = {
  Reel: 'bg-purple-100 text-purple-700',
  Carousel: 'bg-blue-100 text-blue-700',
  Post: 'bg-emerald-100 text-emerald-700',
  Story: 'bg-amber-100 text-amber-700',
}

const platformColors = {
  Instagram: 'bg-pink-50 text-pink-600',
  LinkedIn: 'bg-blue-50 text-blue-600',
  Facebook: 'bg-indigo-50 text-indigo-600',
  TikTok: 'bg-slate-100 text-slate-600',
}

const reachColors = {
  'Very High': 'text-emerald-600',
  'High': 'text-blue-600',
  'Medium': 'text-slate-500',
}

function IdeaCard({ idea }) {
  const [copied, setCopied] = useState(false)
  const [scheduled, setScheduled] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(idea.hook).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSchedule = () => {
    setScheduled(true)
    setTimeout(() => setScheduled(false), 2000)
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col gap-4 hover:shadow-md transition-shadow">
      {/* Top row */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${formatColors[idea.format]}`}>
            {idea.format}
          </span>
          {idea.trending && (
            <span className="flex items-center gap-1 text-xs font-medium text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
              <TrendingUp size={10} />
              Trending
            </span>
          )}
        </div>
        <span className={`text-xs font-medium ${reachColors[idea.estimatedReach]} shrink-0`}>
          {idea.estimatedReach} reach
        </span>
      </div>

      {/* Topic */}
      <div>
        <p className="text-xs font-medium text-slate-400 uppercase tracking-wide mb-1">{idea.topic}</p>
        {/* Hook */}
        <p className="text-slate-900 font-semibold text-sm leading-snug">
          "{idea.hook}"
        </p>
      </div>

      {/* Brief */}
      <p className="text-slate-500 text-xs leading-relaxed border-t border-slate-100 pt-3">
        {idea.brief}
      </p>

      {/* Platforms + actions */}
      <div className="flex items-center justify-between gap-2 pt-1">
        <div className="flex items-center gap-1.5 flex-wrap">
          {idea.platform.map(p => (
            <span key={p} className={`text-xs font-medium px-2 py-1 rounded-md ${platformColors[p] || 'bg-slate-50 text-slate-500'}`}>
              {p}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-all ${
              copied
                ? 'bg-emerald-50 text-emerald-600 border-emerald-200'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-800'
            }`}
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? 'Copied' : 'Copy hook'}
          </button>
          <button
            onClick={handleSchedule}
            className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-all ${
              scheduled
                ? 'bg-emerald-600 text-white'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {scheduled ? <Check size={12} /> : <Sparkles size={12} />}
            {scheduled ? 'Saved' : 'Use this'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function ContentIdeas() {
  const [filter, setFilter] = useState('All')
  const formats = ['All', 'Reel', 'Carousel', 'Post']
  const filtered = filter === 'All' ? contentIdeas : contentIdeas.filter(i => i.format === filter)

  return (
    <div className="p-6 pb-24 md:pb-6">
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          {formats.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                filter === f
                  ? 'bg-blue-600 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">{filtered.length} ideas</span>
          <button className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-600 border border-slate-200 rounded-lg bg-white hover:bg-slate-50 transition-colors">
            <Sparkles size={14} className="text-violet-500" />
            Refresh ideas
          </button>
        </div>
      </div>

      {/* Info banner */}
      <div className="bg-violet-50 border border-violet-200 rounded-xl px-4 py-3 flex items-start gap-3 mb-6">
        <Sparkles size={16} className="text-violet-600 mt-0.5 shrink-0" />
        <p className="text-xs text-violet-700 leading-relaxed">
          <span className="font-semibold">Ideas generated from your conversations.</span>{' '}
          These are based on common client questions, trending topics in Australian property, and your niche in first home buyer finance. Coming soon: AI ideas generated live from your call transcripts.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map(idea => (
          <IdeaCard key={idea.id} idea={idea} />
        ))}
      </div>
    </div>
  )
}
