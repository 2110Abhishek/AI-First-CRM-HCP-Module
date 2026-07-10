import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { Calendar, Clock, Users, BookOpen, Smile, FileText, Plus, Search, Box, Sparkles, Mic } from 'lucide-react'

const InteractionForm = ({ formData }) => {
  const hcps = useSelector(state => state.hcps.items)
  const data = formData || {
    hcpId: '', type: 'Meeting', date: '19-04-2025', time: '19:36', attendees: '', topics: '', sentiment: 'Neutral', outcomes: '', followUp: '', sharedMaterials: ''
  };

  return (
    <div className="interaction-form" style={{ color: '#334155' }}>
      <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '24px', color: '#1e293b' }}>
        Interaction Details
      </h3>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '20px' }}>
        <div className="form-group">
          <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '8px', color: '#64748b', textTransform: 'none' }}>HCP Name</label>
          <div style={{ position: 'relative' }}>
            <input 
              className="input-field" 
              placeholder="Search or select HCP..."
              value={data.hcpId}
              readOnly
              style={{ paddingLeft: '12px', cursor: 'not-allowed', backgroundColor: '#f8fafc' }}
            />
          </div>
        </div>
        <div className="form-group">
          <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '8px', color: '#64748b' }}>Interaction Type</label>
          <select 
            className="input-field"
            value={data.type}
            disabled
            style={{ cursor: 'not-allowed', backgroundColor: '#f8fafc' }}
          >
            <option>Meeting</option>
            <option>Call</option>
            <option>Email</option>
            <option>Symposium</option>
          </select>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '20px' }}>
        <div className="form-group">
          <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '8px', color: '#64748b' }}>Date</label>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <input 
              type="text" 
              className="input-field" 
              value={data.date}
              readOnly
              style={{ paddingRight: '35px', cursor: 'not-allowed', backgroundColor: '#f8fafc' }}
            />
            <Calendar size={16} style={{ position: 'absolute', right: '12px', color: '#94a3b8' }} />
          </div>
        </div>
        <div className="form-group">
          <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '8px', color: '#64748b' }}>Time</label>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <input 
              type="text" 
              className="input-field"
              value={data.time}
              readOnly
              style={{ paddingRight: '35px', cursor: 'not-allowed', backgroundColor: '#f8fafc' }}
            />
            <Clock size={16} style={{ position: 'absolute', right: '12px', color: '#94a3b8' }} />
          </div>
        </div>
      </div>

      <div className="form-group" style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '8px', color: '#64748b' }}>Attendees</label>
        <input 
          type="text" 
          className="input-field" 
          placeholder="Waiting for AI..."
          value={data.attendees}
          readOnly
          style={{ cursor: 'not-allowed', backgroundColor: '#f8fafc' }}
        />
      </div>

      <div className="form-group" style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '8px', color: '#64748b' }}>Topics Discussed</label>
        <div style={{ position: 'relative' }}>
          <textarea 
            className="input-field" 
            rows="3" 
            placeholder="Waiting for AI..."
            value={data.topics}
            readOnly
            style={{ resize: 'none', paddingRight: '35px', cursor: 'not-allowed', backgroundColor: '#f8fafc' }}
          ></textarea>
          <Mic size={16} style={{ position: 'absolute', right: '12px', bottom: '12px', color: '#94a3b8' }} />
        </div>
        <button className="flex-center" style={{ 
          marginTop: '12px', 
          backgroundColor: '#f1f5f9', 
          color: '#334155', 
          border: '1px solid #e2e8f0', 
          padding: '8px 16px', 
          borderRadius: '8px',
          fontSize: '13px',
          fontWeight: '600',
          cursor: 'pointer',
          gap: '8px'
        }}>
          <Sparkles size={14} color="#6366f1" />
          Summarize from Voice Note (Requires Consent)
        </button>
      </div>

      <div style={{ marginBottom: '24px' }}>
        <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '12px', color: '#64748b' }}>Materials Shared / Samples Distributed</label>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {/* Materials Section */}
          <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '12px', backgroundColor: '#fff' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Materials Shared</div>
              <button style={{ 
                backgroundColor: '#fff', 
                border: '1px solid #cbd5e1', 
                borderRadius: '6px', 
                padding: '4px 10px', 
                fontSize: '12px', 
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer'
              }}>
                <Search size={14} /> Search/Add
              </button>
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '8px', fontStyle: 'italic' }}>
              {data.sharedMaterials ? data.sharedMaterials : "No materials added."}
            </div>
          </div>

          {/* Samples Section */}
          <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '12px', backgroundColor: '#fff' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Samples Distributed</div>
              <button style={{ 
                backgroundColor: '#fff', 
                border: '1px solid #cbd5e1', 
                borderRadius: '6px', 
                padding: '4px 10px', 
                fontSize: '12px', 
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer'
              }}>
                <Box size={14} /> Add Sample
              </button>
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '8px', fontStyle: 'italic' }}>No samples added.</div>
          </div>
        </div>
      </div>

      <div style={{ marginBottom: '24px' }}>
        <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '12px', color: '#64748b' }}>Observed/Inferred HCP Sentiment</label>
        <div style={{ display: 'flex', gap: '24px' }}>
          {[
            { label: 'Positive', emoji: '😊' },
            { label: 'Neutral', emoji: '😐' },
            { label: 'Negative', emoji: '☹️' }
          ].map(s => (
            <label key={s.label} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: '500' }}>
              <input 
                type="radio" 
                name="sentiment" 
                checked={data.sentiment === s.label}
                disabled
              />
              <span style={{ fontSize: '16px' }}>{s.emoji}</span>
              {s.label}
            </label>
          ))}
        </div>
      </div>

      <div className="form-group" style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '8px', color: '#64748b' }}>Outcomes</label>
        <textarea 
          className="input-field" 
          rows="2" 
          placeholder="Waiting for AI..."
          value={data.outcomes}
          readOnly
          style={{ resize: 'none', cursor: 'not-allowed', backgroundColor: '#f8fafc' }}
        ></textarea>
      </div>

      <div className="form-group" style={{ marginBottom: '24px' }}>
        <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '8px', color: '#64748b' }}>Follow-up Actions</label>
        <textarea 
          className="input-field" 
          rows="2" 
          placeholder="Waiting for AI..."
          value={data.followUp}
          readOnly
          style={{ resize: 'none', cursor: 'not-allowed', backgroundColor: '#f8fafc' }}
        ></textarea>
      </div>

      <div className="ai-suggestions" style={{ borderTop: '1px solid #f1f5f9', paddingTop: '16px' }}>
        <div style={{ fontSize: '12px', fontWeight: '700', color: '#64748b', marginBottom: '8px', textTransform: 'none' }}>AI Suggested Follow-ups:</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {[
            'Schedule follow-up meeting in 2 weeks',
            'Send OncoBoost Phase III PDF',
            'Add Dr. Sharma to advisory board invite list'
          ].map((item, i) => (
            <div key={i} style={{ fontSize: '12px', color: '#2563eb', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '14px' }}>+</span> {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default InteractionForm
