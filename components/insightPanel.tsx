'use client'

import { useState } from 'react'
import { Insight } from '../types/newsTypes'

const tabs = [
  { id: 'summary' as const, label: 'Ringkasan' },
  { id: 'simplified' as const, label: 'Sederhana' },
  { id: 'analysis' as const, label: 'Analisis' },
  { id: 'impact' as const, label: 'Dampak' },
]

export default function InsightPanel({ insight, loading }: { insight: Insight | null; loading: boolean }) {
  const [activeTab, setActiveTab] = useState<'summary' | 'analysis' | 'impact' | 'simplified'>('summary')

  if (loading) {
    return (
      <div style={{ background: 'white', border: '1px solid #e5e7eb', borderRadius: '16px', padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: '1.1rem' }}>✦</span>
          </div>
          <h3 style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: '0.9rem', color: '#111827' }}>
            Insight Redaksi
          </h3>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: '4px' }}>
            {[0, 150, 300].map(d => (
              <div key={d} style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#3b82f6', animationDelay: `${d}ms` }} className="animate-bounce" />
            ))}
          </div>
        </div>
        {[80, 60, 90, 50].map((w, i) => (
          <div key={i} className="animate-pulse" style={{ height: '12px', borderRadius: '6px', background: '#f3f4f6', width: `${w}%`, marginBottom: '10px' }} />
        ))}
      </div>
    )
  }

  if (!insight) return null

  return (
    <div style={{ background: 'white', border: '1px solid #e5e7eb', borderRadius: '16px', overflow: 'hidden' }}>

      {/* Header */}
      <div style={{ padding: '16px 20px', borderBottom: '1px solid #f3f4f6' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '34px', color: '#2563eb', height: '34px', borderRadius: '10px', background: '#f9fafb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: '1rem' }}>✦</span>
          </div>
          <h3 style={{ fontFamily: 'var(--font-ui)', fontWeight: 700, fontSize: '0.88rem', color: '#111827' }}>
            Insight Redaksi
          </h3>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: '1px solid #f3f4f6' }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              flex: 1,
              padding: '10px 4px',
              fontFamily: 'var(--font-ui)',
              fontSize: '0.68rem',
              fontWeight: 600,
              color: activeTab === tab.id ? '#111827' : '#9ca3af',
              background: 'none',
              border: 'none',
              borderBottom: activeTab === tab.id ? '2px solid #111827' : '2px solid transparent',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ padding: '16px 20px' }}>
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.85rem', color: '#374151', lineHeight: 1.75 }}>
          {insight[activeTab]}
        </p>
      </div>

      {/* Keywords */}
      {insight.keywords?.length > 0 && (
        <div style={{ padding: '0 20px 16px' }}>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.62rem', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>
            Kata Kunci
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {insight.keywords.map((kw: string) => (
              <span key={kw} style={{
                fontFamily: 'var(--font-ui)',
                fontSize: '0.72rem',
                background: '#f3f4f6',
                color: '#374151',
                border: '1px solid #e5e7eb',
                padding: '3px 10px',
                borderRadius: '999px',
              }}>
                {kw}
              </span>
            ))}
          </div>
        </div>
      )}

    </div>
  )
}