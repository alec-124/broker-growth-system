import { Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Pipeline from './pages/Pipeline'
import Onboarding from './pages/Onboarding'
import AutomationHealth from './pages/AutomationHealth'
import ContentIdeas from './pages/ContentIdeas'
import Settings from './pages/Settings'

export default function App() {
  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Navigate to="/pipeline" replace />} />
            <Route path="/pipeline" element={<Pipeline />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/automation" element={<AutomationHealth />} />
            <Route path="/content" element={<ContentIdeas />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
