import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchHCPs } from './store/hcpSlice'
import InteractionForm from './components/LogInteractionScreen/InteractionForm'
import AIChatAssistant from './components/LogInteractionScreen/AIChatAssistant'
import { MessageSquare, Layout, LogOut, Settings, Users, Calendar } from 'lucide-react'

function App() {
  const dispatch = useDispatch()
  const [activeTab, setActiveTab] = useState('log')
  const [draftFormData, setDraftFormData] = useState({
    hcpId: '',
    type: 'Meeting',
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().slice(0,5),
    attendees: '',
    topics: '',
    sentiment: 'Neutral',
    outcomes: '',
    followUp: '',
    sharedMaterials: ''
  })

  useEffect(() => {
    dispatch(fetchHCPs())
  }, [dispatch])

  const handleFormDataExtracted = (data) => {
    if (!data) return;
    setDraftFormData(prev => ({
      ...prev,
      hcpId: data.hcp_id !== undefined ? data.hcp_id : prev.hcpId,
      type: data.type || prev.type,
      date: data.date_str || prev.date,
      attendees: data.attendees !== undefined ? data.attendees : prev.attendees,
      topics: data.topics !== undefined ? data.topics : prev.topics,
      sentiment: data.sentiment || prev.sentiment,
      outcomes: data.outcomes !== undefined ? data.outcomes : prev.outcomes,
      followUp: data.follow_up !== undefined ? data.follow_up : prev.followUp,
      sharedMaterials: data.shared_materials !== undefined ? data.shared_materials : prev.sharedMaterials,
    }));
  }

  return (
    <div className="app-container" style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f0f2f5' }}>
      {/* Main Content */}
      <main style={{ flex: 1, padding: '32px 48px', overflowY: 'auto' }}>
        <header style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 style={{ fontSize: '26px', fontWeight: '700', margin: 0, color: '#0f172a', letterSpacing: '-0.02em' }}>Log HCP Interaction</h1>
            <p style={{ color: '#64748b', marginTop: '6px', fontSize: '15px' }}>Record your meeting details manually or via AI assistant.</p>
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <button style={{ 
              backgroundColor: '#fff', 
              color: '#64748b', 
              border: '1px solid #e2e8f0',
              padding: '10px 20px',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer'
            }}>Cancel</button>
            <button className="btn-primary" style={{ padding: '10px 24px', fontSize: '14px' }}>Save Interaction</button>
          </div>
        </header>

        <div className="content-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 400px', gap: '32px', alignItems: 'start' }}>
          <div className="left-pane premium-card" style={{ padding: '32px', minHeight: '800px' }}>
            <InteractionForm formData={draftFormData} />
          </div>
          <div className="right-pane premium-card" style={{ padding: '0', display: 'flex', flexDirection: 'column', minHeight: '700px', position: 'sticky', top: '32px' }}>
            <AIChatAssistant onFormDataExtracted={handleFormDataExtracted} />
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
