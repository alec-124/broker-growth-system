import { useState } from 'react'
import { broker } from '../data/synthetic'
import { Save, CheckCircle, ExternalLink } from 'lucide-react'

function SectionTitle({ children, sub }) {
  return (
    <div className="mb-4">
      <h3 className="text-slate-900 font-semibold">{children}</h3>
      {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
    </div>
  )
}

function Field({ label, defaultValue, type = 'text', placeholder }) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-500 mb-1">{label}</label>
      <input
        type={type}
        defaultValue={defaultValue}
        placeholder={placeholder}
        className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
      />
    </div>
  )
}

function Toggle({ label, sub, defaultChecked }) {
  const [on, setOn] = useState(defaultChecked)
  return (
    <div className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
      <div>
        <p className="text-sm font-medium text-slate-700">{label}</p>
        {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
      </div>
      <button
        onClick={() => setOn(!on)}
        className={`relative w-10 h-6 rounded-full transition-colors duration-200 ${on ? 'bg-blue-600' : 'bg-slate-200'}`}
      >
        <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-200 ${on ? 'translate-x-4.5' : 'translate-x-0.5'}`} />
      </button>
    </div>
  )
}

const integrations = [
  { name: 'GoHighLevel', desc: 'CRM and automation backbone', status: 'connected', color: 'text-emerald-600 bg-emerald-50' },
  { name: 'Meta Ads', desc: 'Facebook & Instagram lead campaigns', status: 'connected', color: 'text-emerald-600 bg-emerald-50' },
  { name: 'Connective Mercury', desc: 'Aggregator CRM', status: 'not connected', color: 'text-amber-600 bg-amber-50' },
  { name: 'Malu', desc: 'Call transcription', status: 'connected', color: 'text-emerald-600 bg-emerald-50' },
  { name: 'Google Reviews', desc: 'Auto review requests post-settlement', status: 'connected', color: 'text-emerald-600 bg-emerald-50' },
  { name: 'Quickli', desc: 'Servicing calculator', status: 'not connected', color: 'text-slate-500 bg-slate-50' },
]

export default function Settings() {
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="p-6 pb-24 md:pb-6 max-w-3xl">
      <div className="space-y-6">
        {/* Profile */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <SectionTitle sub="Your personal and business details">Profile</SectionTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Full Name" defaultValue={broker.name} />
            <Field label="Business Name" defaultValue={broker.business} />
            <Field label="Email" defaultValue={broker.email} type="email" />
            <Field label="Mobile" defaultValue={broker.phone} type="tel" />
            <Field label="Credit Rep Number" defaultValue={broker.license} />
            <Field label="Aggregator" defaultValue={broker.aggregator} />
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-500 mb-1">Niche / Specialty</label>
              <input
                defaultValue={broker.niche}
                className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              />
            </div>
          </div>
        </div>

        {/* Branding */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <SectionTitle sub="Customise how your dashboard looks">Branding</SectionTitle>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Brand Name</label>
              <input
                defaultValue="Broker Growth System"
                className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-2">Primary Colour</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  defaultValue="#2563EB"
                  className="w-10 h-10 rounded-lg border border-slate-200 cursor-pointer p-0.5"
                />
                <input
                  defaultValue="#2563EB"
                  placeholder="#2563EB"
                  className="w-36 px-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white font-mono"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-2">Logo</label>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                  <span className="text-white text-sm font-bold">KS</span>
                </div>
                <button className="px-4 py-2 text-sm font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                  Upload logo
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <SectionTitle sub="Choose when and how you get alerted">Notifications</SectionTitle>
          <div>
            <Toggle label="New enquiry alert" sub="Instant push notification when a lead submits" defaultChecked={true} />
            <Toggle label="Speed to lead SMS" sub="Alert if a lead hasn't been contacted within 10 minutes" defaultChecked={true} />
            <Toggle label="Discovery call reminder" sub="Notification 1 hour before each booked call" defaultChecked={true} />
            <Toggle label="Weekly pipeline summary" sub="Every Monday at 8am — pipeline snapshot" defaultChecked={true} />
            <Toggle label="Automation failure alert" sub="If any automation stops working" defaultChecked={true} />
            <Toggle label="Content idea refresh" sub="Weekly new content ideas every Sunday" defaultChecked={false} />
          </div>
        </div>

        {/* Integrations */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <SectionTitle sub="Connected tools and platforms">Integrations</SectionTitle>
          <div className="space-y-3">
            {integrations.map(({ name, desc, status, color }) => (
              <div key={name} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
                <div>
                  <p className="text-sm font-medium text-slate-900">{name}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{desc}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${color}`}>
                    {status === 'connected' ? 'Connected' : 'Not connected'}
                  </span>
                  <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                    <ExternalLink size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Save button */}
        <div className="flex justify-end">
          <button
            onClick={handleSave}
            className={`flex items-center gap-2 px-6 py-2.5 text-sm font-semibold rounded-lg transition-all ${
              saved
                ? 'bg-emerald-600 text-white'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {saved ? <CheckCircle size={15} /> : <Save size={15} />}
            {saved ? 'Saved' : 'Save changes'}
          </button>
        </div>
      </div>
    </div>
  )
}
