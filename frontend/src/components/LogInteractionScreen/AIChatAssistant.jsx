import React, { useState, useRef, useEffect } from 'react'
import { Globe, Send, Play, Bot, User, Sparkles, Navigation } from 'lucide-react'
import axios from 'axios'

const AIChatAssistant = ({ onFormDataExtracted }) => {
  const [messages, setMessages] = useState([
    { 
      role: 'assistant', 
      content: 'Log interaction details here (e.g., "Met Dr. Smith, discussed Product X efficacy, positive sentiment, shared brochure") or ask for help.' 
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const chatEndRef = useRef(null)

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMsg = { role: 'user', content: input }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setIsLoading(true)

    try {
      const response = await axios.post('http://localhost:8000/chat', {
        messages: [...messages, userMsg].map(m => ({ role: m.role, content: m.content }))
      })
      
      setMessages(prev => [...prev, { role: 'assistant', content: response.data.response }])
      
      if (response.data.form_data && onFormDataExtracted) {
        onFormDataExtracted(response.data.form_data);
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "I'm sorry, I encountered an error connecting to the AI service." }])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="ai-assistant-container" style={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: '600px', backgroundColor: '#fcfdff' }}>
      {/* Header */}
      <div style={{ padding: '20px', borderBottom: '1px solid #f1f5f9' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Globe size={18} color="#2563eb" />
          <div>
            <div style={{ fontSize: '15px', fontWeight: '700', color: '#1e293b' }}>AI Assistant</div>
            <div style={{ fontSize: '12px', color: '#64748b' }}>Log interaction via chat</div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="messages-area" style={{ flex: 1, padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ 
            display: 'flex', 
            justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start'
          }}>
            <div style={{ 
              backgroundColor: '#fff',
              color: '#334155',
              padding: '16px 20px',
              borderRadius: '12px',
              border: '1px solid #e2e8f0',
              fontSize: '13px',
              lineHeight: '1.6',
              maxWidth: '90%',
              boxShadow: '0 1px 3px rgba(0,0,0,0.02)'
            }}>
              {msg.content}
            </div>
          </div>
        ))}
        {isLoading && (
          <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
             <div style={{ padding: '12px 20px', backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', fontSize: '13px', display: 'flex', gap: '4px' }}>
                <div style={{ width: '4px', height: '4px', backgroundColor: '#94a3b8', borderRadius: '50%' }}></div>
                <div style={{ width: '4px', height: '4px', backgroundColor: '#94a3b8', borderRadius: '50%' }}></div>
                <div style={{ width: '4px', height: '4px', backgroundColor: '#94a3b8', borderRadius: '50%' }}></div>
             </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input */}
      <div style={{ padding: '20px', borderTop: '1px solid #f1f5f9', backgroundColor: '#fff' }}>
        <div style={{ display: 'flex', gap: '12px' }}>
          <input 
            type="text" 
            className="input-field" 
            placeholder="Describe interaction..." 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            disabled={isLoading}
            style={{ flex: 1, height: '40px' }}
          />
          <button 
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            style={{ 
              height: '40px',
              backgroundColor: '#94a3b8', /* Grey button as in image */
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              padding: '0 16px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '14px',
              fontWeight: '600',
              transition: 'all 0.2s'
            }}
          >
            <Navigation size={14} style={{ transform: 'rotate(90deg)' }} />
            Log
          </button>
        </div>
      </div>
    </div>
  )
}

export default AIChatAssistant
