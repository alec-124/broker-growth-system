import { useState } from 'react'
import { leads, pipelineStages } from '../data/synthetic'
import { User, Calendar, Tag, ChevronRight, TrendingUp, Users, CheckCircle, DollarSign } from 'lucide-react'

const sourceColors = {
  'Meta Ads': 'bg-blue-50 text-blue-700',
  'Instagram': 'bg-pink-50 text-pink-700',
  'Referral': 'bg-emerald-50 text-emerald-700',
  'Organic': 'bg-slate-50 text-slate-600',
}

function LeadCard({ lead, stage }) {
  const [expanded, setExpanded] = useState(false)
  const daysSince = Math.floor((new Date() - new Date(lead.dateAdded)) / (1000 * 60 * 60 * 24))

  return (
    <div
      className="bg-white rounded-xl border border-slate-200 p-3.5 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
      onClick={() => setExpanded(!expanded)}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 bg-slate-100 rounded-full flex items-center justify-center shrink-0">
            <span className="text-slate-600 text-xs font-semibold">
              {lead.name.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <span className="text-slate-900 text-sm font-medium truncate">{lead.name}</span>
        </div>
        <ChevronRight
          size={14}
          className={`text-slate-400 shrink-0 transition-transform ${expanded ? 'rotate-90' : ''}`}
        />
      </div>

      <div className="flex flex-wrap gap-1.5 mb-2">
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${sourceColors[lead.source] || 'bg-slate-50 text-slate-600'}`}>
          {lead.source}
        </span>
        <span className="text-xs px-2 py-0.5 rounded-full bg-slate-50 text-slate-600 font-medium">
          {lead.goal}
        </span>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400">
        <span className="flex items-center gap-1">
          <Calendar size={11} />
          {daysSince === 0 ? 'Today' : `${daysSince}d ago`}
        </span>
        <span className="font-medium text-slate-600">
          ${(lead.loanAmount / 1000).toFixed(0)}k
        </span>
      </div>

      {expanded && (
        <div className="mt-3 pt-3 border-t border-slate-100">
          <p className="text-xs text-slate-600 mb-2">{lead.note}</p>
          <div className="flex flex-wrap gap-1">
            {lead.tags.map(t => (
              <span key={t} className="text-xs px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded">
                {t}
              </span>
            ))}
          </div>
          {lead.callDate && (
            <p className="text-xs text-cyan-600 font-medium mt-2">
              Call: {new Date(lead.callDate).toLocaleDateString('en-AU', { weekday: 'short', day: 'numeric', month: 'short' })}
            </p>
          )}
          {lead.settledDate && (
            <p className="text-xs text-emerald-600 font-medium mt-2">
              Settled: {new Date(lead.settledDate).toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' })}
            </p>
          )}
        </div>
      )}
    </div>
  )
}

export default function Pipeline() {
  const totalLeads = leads.length
  const settledLeads = leads.filter(l => l.stage === 'settled')
  const totalValue = leads.reduce((sum, l) => sum + l.loanAmount, 0)
  const conversionRate = Math.round((settledLeads.length / totalLeads) * 100)

  const stats = [
    { label: 'Total Leads', value: totalLeads, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Pipeline Value', value: `$${(totalValue / 1000000).toFixed(1)}m`, icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Settled This Quarter', value: settledLeads.length, icon: CheckCircle, color: 'text-slate-600', bg: 'bg-slate-100' },
    { label: 'Conversion Rate', value: `${conversionRate}%`, icon: TrendingUp, color: 'text-violet-600', bg: 'bg-violet-50' },
  ]

  return (
    <div className="p-6 pb-24 md:pb-6">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className={`w-9 h-9 ${bg} rounded-lg flex items-center justify-center shrink-0`}>
                <Icon size={16} className={color} />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900 leading-tight">{value}</p>
                <p className="text-xs text-slate-500 mt-0.5">{label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Kanban */}
      <div className="overflow-x-auto -mx-6 px-6">
        <div className="flex gap-4 min-w-max pb-4">
          {pipelineStages.map(stage => {
            const stageLeads = leads.filter(l => l.stage === stage.id)
            return (
              <div key={stage.id} className="w-64 shrink-0">
                {/* Column header */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className={`w-2.5 h-2.5 rounded-full ${stage.color}`} />
                    <span className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
                      {stage.label}
                    </span>
                  </div>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${stage.light}`}>
                    {stageLeads.length}
                  </span>
                </div>

                {/* Cards */}
                <div className="space-y-3">
                  {stageLeads.length === 0 ? (
                    <div className="bg-white border border-dashed border-slate-200 rounded-xl p-4 text-center">
                      <p className="text-xs text-slate-400">No leads here</p>
                    </div>
                  ) : (
                    stageLeads.map(lead => (
                      <LeadCard key={lead.id} lead={lead} stage={stage} />
                    ))
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
