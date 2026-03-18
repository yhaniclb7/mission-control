'use client';

import { useState } from 'react';
import { Users, CalendarDays, Building2 } from 'lucide-react';
import TopNav from '@/components/TopNav';
import StatsBar from '@/components/StatsBar';
import TeamView from '@/components/TeamView';
import CalendarView from '@/components/CalendarView';
import OfficeView from '@/components/OfficeView';

type Tab = 'team' | 'calendar' | 'office';

const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: 'team', label: 'Team', icon: <Users size={15} /> },
  { id: 'calendar', label: 'Calendar', icon: <CalendarDays size={15} /> },
  { id: 'office', label: 'Office', icon: <Building2 size={15} /> },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>('team');

  return (
    <main style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', flexDirection: 'column' }}>
      <TopNav />
      <StatsBar />

      {/* Tab navigation */}
      <div
        style={{
          display: 'flex',
          gap: '0.25rem',
          padding: '0.875rem 1.5rem 0',
          borderBottom: '1px solid var(--border)',
          background: 'var(--bg)',
          position: 'sticky',
          top: '3.5rem',
          zIndex: 40,
        }}
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.5rem 1rem',
                background: 'none',
                border: 'none',
                borderBottom: `2px solid ${isActive ? 'var(--text-primary)' : 'transparent'}`,
                color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
                fontSize: '0.82rem',
                fontWeight: isActive ? 600 : 400,
                cursor: 'pointer',
                transition: 'color 0.15s, border-color 0.15s',
                marginBottom: '-1px',
                borderRadius: '0 0 0 0',
                fontFamily: "'Inter', system-ui, sans-serif",
              }}
              onMouseEnter={(e) => {
                if (!isActive) (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-secondary)';
              }}
              onMouseLeave={(e) => {
                if (!isActive) (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-muted)';
              }}
            >
              <span style={{ opacity: isActive ? 1 : 0.7 }}>{tab.icon}</span>
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {activeTab === 'team' && (
          <div className="tab-panel">
            <TeamView />
          </div>
        )}
        {activeTab === 'calendar' && (
          <div className="tab-panel">
            <CalendarView />
          </div>
        )}
        {activeTab === 'office' && (
          <div className="tab-panel">
            <OfficeView />
          </div>
        )}
      </div>
    </main>
  );
}
