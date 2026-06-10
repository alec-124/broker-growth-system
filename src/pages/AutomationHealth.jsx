import { automationStats, automations, recentActivity } from '../data/synthetic'
import { Zap, Clock, Mail, RefreshCw, CheckCircle, AlertCircle, Activity } from 'lucide-react'

const metricColor = {
  response_time: 'text-blue-600',
  open_rate: 'text-violet-600',
  show_rate: 'text-emerald-600',
  reply_rate: 'text-cyan-600',
  count: 'text-amber-600',
  delivery: 'text-emerald-600',
}

export default function AutomationHealth() {
  const { avgResponseTime, contactedIn5Min, welcomeOpenRate, nurtureOpenRate, reactivationOpenRate } = automationStats

  const heroStats = [
    {
      label: 'Avg Speed to Lead',
      value: avgResponseTime,
      sub: 'Last 30 days',
      icon: Clock,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      good: true,
    },
    {
      label: 'Contacted in 5 min',
      value: `${contactedIn5Min}%`,
      sub: 'Of all new enquiries',
      icon: Zap,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      good: true,
    },
    {
      label: 'Nurture Open Rate',
      value: `${nurtureOpenRate}%`,
      sub: 'Industry avg: 28%',
      icon: Mail,
      color: 'text-violet-600',
      bg: 'bg-violet-50',
      good: true,
    },
    {
      label: 'Reactivation Open Rate',
      value: `${reactivationOpenRate}%`,
      sub: 'Past client campaign',
      icon: RefreshCw,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
      good: true,
    },
  ]

  return (
    <div className="p-6 pb-24 md:pb-6">
      {/* Hero stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {heroStats.map(({ label, value, sub, icon: Icon, color, bg, good }) => (
          <div key={label} className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div className="flex items-start justify-between mb-3">
              <div className={`w-9 h-9 ${bg} rounded-lg flex items-center justify-center`}>
                <Icon size={17} className={color} />
              </div>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${good ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                {good ? 'Good' : 'Check'}
              </span>
            </div>
            <p className={`text-2xl font-bold ${color} leading-tight mb-0.5`}>{value}</p>
            <p className="text-sm font-medium text-slate-700">{label}</p>
            <p className="text-xs text-slate-400 mt-0.5">{sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Automations table */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-slate-900">Active Automations</h3>
              <p className="text-xs text-slate-400 mt-0.5">{automations.filter(a => a.status === 'active').length} of {automations.length} running</p>
            </div>
            <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              All systems live
            </span>
          </div>
          <div className="divide-y divide-slate-100">
            {automations.map(auto => (
              <div key={auto.id} className="px-5 py-4 flex items-start gap-4 hover:bg-slate-50 transition-colors">
                <div className="mt-0.5">
                  {auto.status === 'active'
                    ? <CheckCircle size={16} className="text-emerald-500" />
                    : <AlertCircle size={16} className="text-amber-500" />
                  }
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium text-slate-900">{auto.name}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{auto.description}</p>
                    </div>
                    <span className={`text-xs font-semibold shrink-0 ${metricColor[auto.metricType] || 'text-slate-600'}`}>
                      {auto.metric}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-xs text-slate-400">
                      <span className="font-medium text-slate-500">Trigger:</span> {auto.trigger}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">Last fired: {auto.lastFired}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity feed */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100">
            <h3 className="font-semibold text-slate-900">Recent Activity</h3>
            <p className="text-xs text-slate-400 mt-0.5">Live automation events</p>
          </div>
          <div className="divide-y divide-slate-100">
            {recentActivity.map((event, i) => (
              <div key={i} className="px-5 py-3.5 flex items-start gap-3">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 shrink-0" />
                <div>
                  <p className="text-sm text-slate-700 leading-snug">{event.text}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{event.time}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="px-5 py-3 border-t border-slate-100">
            <button className="text-xs text-blue-600 font-medium hover:text-blue-700">
              View full activity log
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
