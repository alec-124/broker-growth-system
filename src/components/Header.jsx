import { useLocation } from 'react-router-dom'
import { Bell, TrendingUp } from 'lucide-react'

const titles = {
  '/pipeline': { title: 'Lead Pipeline', sub: 'Track every lead through your funnel' },
  '/onboarding': { title: 'Client Onboarding', sub: 'Submit your business details to get set up' },
  '/automation': { title: 'Automation Health', sub: 'Live status of your automations' },
  '/content': { title: 'Content Ideas', sub: 'AI-suggested content based on your conversations' },
  '/settings': { title: 'Settings', sub: 'Manage your profile and preferences' },
}

export default function Header() {
  const { pathname } = useLocation()
  const { title, sub } = titles[pathname] || { title: 'Broker Growth System', sub: '' }

  return (
    <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shrink-0">
      {/* Mobile logo */}
      <div className="md:hidden flex items-center gap-2">
        <div className="w-7 h-7 bg-blue-600 rounded-md flex items-center justify-center">
          <TrendingUp size={14} className="text-white" />
        </div>
        <span className="text-slate-900 font-semibold text-sm">Broker Growth System</span>
      </div>

      {/* Desktop title */}
      <div className="hidden md:block">
        <h1 className="text-slate-900 font-semibold text-lg leading-tight">{title}</h1>
        <p className="text-slate-500 text-sm">{sub}</p>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-3">
        <button className="relative p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-600 rounded-full"></span>
        </button>
        <div className="hidden md:flex items-center gap-2.5 pl-3 border-l border-slate-200">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-bold">KS</span>
          </div>
          <div>
            <p className="text-slate-900 text-sm font-medium leading-tight">Karen Sinclair</p>
            <p className="text-slate-400 text-xs leading-tight">KS Finance</p>
          </div>
        </div>
      </div>
    </header>
  )
}
