import { useState } from 'react'
import { CheckCircle, ChevronRight, ChevronLeft } from 'lucide-react'

const steps = [
  'Business Details',
  'Tech Stack',
  'GHL Access',
  'Ad Account',
  'Target Audience',
  'Pipeline Stages',
]

function Input({ label, placeholder, type = 'text', hint }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
      {hint && <p className="text-xs text-slate-400 mb-1">{hint}</p>}
      <input
        type={type}
        placeholder={placeholder}
        className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white placeholder-slate-400"
      />
    </div>
  )
}

function Select({ label, options, hint }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
      {hint && <p className="text-xs text-slate-400 mb-1">{hint}</p>}
      <select className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-slate-700">
        <option value="">Select...</option>
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
    </div>
  )
}

function Checkbox({ label }) {
  return (
    <label className="flex items-center gap-2.5 cursor-pointer group">
      <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
      <span className="text-sm text-slate-700 group-hover:text-slate-900">{label}</span>
    </label>
  )
}

const stepContent = [
  // Step 0: Business Details
  <div className="space-y-4" key="business">
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <Input label="Full Name" placeholder="Karen Sinclair" />
      <Input label="Business Name" placeholder="KS Finance" />
      <Input label="Email Address" placeholder="karen@ksfinance.com.au" type="email" />
      <Input label="Mobile Number" placeholder="0412 345 678" type="tel" />
      <Input label="Credit Rep Number (CRN)" placeholder="567890" />
      <Select label="Aggregator" options={['Connective', 'LMG', 'Finsure', 'PLAN Australia', 'Outsource Financial', 'Other']} />
      <Input label="Years in Broking" placeholder="e.g. 2" type="number" />
      <Select label="Business State" options={['NSW', 'VIC', 'QLD', 'WA', 'SA', 'TAS', 'ACT', 'NT']} />
    </div>
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">Business Description</label>
      <textarea
        rows={3}
        placeholder="Brief description of your niche and ideal client..."
        className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white placeholder-slate-400 resize-none"
      />
    </div>
  </div>,

  // Step 1: Tech Stack
  <div className="space-y-5" key="tech">
    <div>
      <p className="text-sm font-medium text-slate-700 mb-3">Which tools are you currently using?</p>
      <div className="grid grid-cols-2 gap-2">
        {['GoHighLevel (GHL)', 'Connective Mercury CRM', 'Apply Online (AOL)', 'Quickli', 'Broker Bible', 'Malu (transcription)', 'Zapier / Make', 'Monday.com', 'Google Workspace', 'Meta Business Suite', 'Calendly / Cal.com', 'Canva'].map(tool => (
          <Checkbox key={tool} label={tool} />
        ))}
      </div>
    </div>
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">Any other tools not listed?</label>
      <textarea
        rows={2}
        placeholder="e.g. Loanapp, Salestrekker..."
        className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white placeholder-slate-400 resize-none"
      />
    </div>
    <Select
      label="Do you have an active GHL account?"
      options={['Yes — I have my own account', 'Yes — through my aggregator', 'No — I need one set up', 'Not sure']}
    />
  </div>,

  // Step 2: GHL Access
  <div className="space-y-4" key="ghl">
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
      <p className="text-sm text-blue-800 font-medium mb-1">We'll need access to set up your automations</p>
      <p className="text-xs text-blue-600">You can add us as an agency user in GHL. We'll walk you through this after setup.</p>
    </div>
    <Input label="GHL Account Email" placeholder="Email linked to your GHL account" type="email" />
    <Input label="GHL Sub-Account Name" placeholder="e.g. KS Finance" hint="Found in Settings > Sub-Accounts" />
    <Select
      label="GHL Plan"
      options={['Starter ($97/mo)', 'Unlimited ($297/mo)', 'Agency', "Don't know"]}
    />
    <div>
      <p className="text-sm font-medium text-slate-700 mb-3">What's currently working in your GHL?</p>
      <div className="grid grid-cols-2 gap-2">
        {['Landing page live', 'Form connected', 'Calendar set up', 'SMS sending', 'Email sending', 'Workflows built', 'Pipeline created', 'Contacts importing'].map(item => (
          <Checkbox key={item} label={item} />
        ))}
      </div>
    </div>
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">Current issues or blockers</label>
      <textarea
        rows={3}
        placeholder="e.g. SMS not sending, phone number not showing on outbound calls..."
        className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white placeholder-slate-400 resize-none"
      />
    </div>
  </div>,

  // Step 3: Ad Account
  <div className="space-y-4" key="ads">
    <Select
      label="Are you currently running paid ads?"
      options={['Yes — Meta (Facebook/Instagram)', 'Yes — Google', 'Yes — both', 'No — not yet', 'No — organic only']}
    />
    <Input label="Meta Business Manager ID" placeholder="e.g. 123456789" hint="Found in Meta Business Suite > Business Settings" />
    <Input label="Facebook Ad Account ID" placeholder="act_XXXXXXXXX" />
    <Input label="Instagram Profile URL" placeholder="https://instagram.com/yourprofile" />
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">Monthly ad spend</label>
      <select className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-slate-700">
        <option>Under $500/mo</option>
        <option>$500 – $1,000/mo</option>
        <option>$1,000 – $2,500/mo</option>
        <option>$2,500 – $5,000/mo</option>
        <option>$5,000+/mo</option>
      </select>
    </div>
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">What's your ad currently linking to?</label>
      <div className="space-y-2">
        {['GHL landing page', 'External website', 'Direct to calendar', 'Direct to Messenger/DM', 'Not running ads yet'].map(item => (
          <Checkbox key={item} label={item} />
        ))}
      </div>
    </div>
  </div>,

  // Step 4: Target Audience
  <div className="space-y-4" key="audience">
    <div>
      <p className="text-sm font-medium text-slate-700 mb-3">Primary client type (select all that apply)</p>
      <div className="grid grid-cols-2 gap-2">
        {['First Home Buyers', 'Upsizers / Next Home', 'Investors', 'Refinancers', 'Self-Employed', 'Professionals (doctors, lawyers)', 'Single women', 'Expats / Non-residents', 'SMSF borrowers', 'Debt consolidation'].map(item => (
          <Checkbox key={item} label={item} />
        ))}
      </div>
    </div>
    <Select label="Primary age bracket" options={['18–25', '25–35', '35–45', '45–55', '55+']} />
    <Select label="Geographic focus" options={['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide', 'National (all states)', 'Regional focus']} />
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">Average loan size</label>
      <select className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-slate-700">
        <option>Under $400k</option>
        <option>$400k – $600k</option>
        <option>$600k – $800k</option>
        <option>$800k – $1.2m</option>
        <option>$1.2m+</option>
      </select>
    </div>
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">What makes your service different?</label>
      <textarea
        rows={3}
        placeholder="e.g. I specialise in first home buyer women, Help to Buy and 5% deposit schemes..."
        className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white placeholder-slate-400 resize-none"
      />
    </div>
  </div>,

  // Step 5: Pipeline Stages
  <div className="space-y-4" key="pipeline">
    <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
      <p className="text-sm text-slate-700 font-medium mb-1">Your pipeline will be pre-built with these stages</p>
      <p className="text-xs text-slate-500">These are based on best practice for Australian mortgage brokers. You can customise them below.</p>
    </div>
    <div className="space-y-2">
      {[
        'New Enquiry',
        'Pre-Qualification in Progress',
        'Discovery Call Booked',
        'Not Ready — Nurture',
        'Qualified',
        'Application in Progress',
        'Settled',
      ].map((stage, i) => (
        <div key={stage} className="flex items-center gap-3 bg-white border border-slate-200 rounded-lg px-4 py-3">
          <span className="w-5 h-5 bg-slate-100 text-slate-500 text-xs font-bold rounded-full flex items-center justify-center shrink-0">
            {i + 1}
          </span>
          <input
            defaultValue={stage}
            className="flex-1 text-sm text-slate-700 bg-transparent focus:outline-none"
          />
        </div>
      ))}
    </div>
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">Any additional stages specific to your workflow?</label>
      <textarea
        rows={2}
        placeholder="e.g. Awaiting Bank Valuation, Pre-Approval Issued..."
        className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white placeholder-slate-400 resize-none"
      />
    </div>
    <Select
      label="When would you like to go live?"
      options={['ASAP — within 1 week', '2–4 weeks', 'Next month', 'Just exploring for now']}
    />
  </div>,
]

export default function Onboarding() {
  const [step, setStep] = useState(0)
  const [submitted, setSubmitted] = useState(false)

  if (submitted) {
    return (
      <div className="p-6 pb-24 md:pb-6 flex items-center justify-center min-h-[60vh]">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={32} className="text-emerald-600" />
          </div>
          <h2 className="text-slate-900 font-bold text-xl mb-2">You're all set</h2>
          <p className="text-slate-500 text-sm mb-6">
            We've received your details. Our team will review your setup and be in touch within 1 business day to kick off your onboarding.
          </p>
          <button
            onClick={() => { setSubmitted(false); setStep(0) }}
            className="text-sm text-blue-600 font-medium hover:text-blue-700"
          >
            Submit another response
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 pb-24 md:pb-6 max-w-2xl mx-auto">
      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-medium text-slate-500">Step {step + 1} of {steps.length}</p>
          <p className="text-xs font-medium text-slate-500">{Math.round(((step + 1) / steps.length) * 100)}% complete</p>
        </div>
        <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 rounded-full transition-all duration-300"
            style={{ width: `${((step + 1) / steps.length) * 100}%` }}
          />
        </div>
        <div className="flex mt-3 gap-1 overflow-x-auto">
          {steps.map((s, i) => (
            <button
              key={s}
              onClick={() => i <= step && setStep(i)}
              className={`shrink-0 text-xs px-2.5 py-1 rounded-full font-medium transition-colors ${
                i === step
                  ? 'bg-blue-600 text-white'
                  : i < step
                  ? 'bg-blue-100 text-blue-700 cursor-pointer hover:bg-blue-200'
                  : 'bg-slate-100 text-slate-400 cursor-default'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Card */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
        <h2 className="text-slate-900 font-semibold text-lg mb-1">{steps[step]}</h2>
        <p className="text-slate-500 text-sm mb-6">
          {step === 0 && 'Tell us about your brokerage so we can personalise your setup.'}
          {step === 1 && "Let us know what's already in your stack so we can integrate seamlessly."}
          {step === 2 && 'We need access to your GHL account to build and deploy your automations.'}
          {step === 3 && 'Connect your ad account so leads flow directly into your pipeline.'}
          {step === 4 && 'The more we know about your ideal client, the better we can target and nurture.'}
          {step === 5 && 'Confirm your pipeline stages — these will be pre-built in GHL on your behalf.'}
        </p>
        {stepContent[step]}
      </div>

      {/* Nav */}
      <div className="flex items-center justify-between mt-6">
        <button
          onClick={() => setStep(s => s - 1)}
          disabled={step === 0}
          className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft size={16} />
          Back
        </button>
        {step < steps.length - 1 ? (
          <button
            onClick={() => setStep(s => s + 1)}
            className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            Next
            <ChevronRight size={16} />
          </button>
        ) : (
          <button
            onClick={() => setSubmitted(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 text-white text-sm font-semibold rounded-lg hover:bg-emerald-700 transition-colors"
          >
            <CheckCircle size={16} />
            Submit
          </button>
        )}
      </div>
    </div>
  )
}
