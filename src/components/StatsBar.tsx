'use client';

import { Users, Clock, Briefcase, TrendingUp } from 'lucide-react';
import { STATS } from '@/lib/data';

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: number | string;
  color: string;
}

function StatCard({ icon, label, value, color }: StatCardProps) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.75rem 1.25rem',
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: '0.625rem',
        flex: 1,
        minWidth: '160px',
      }}
    >
      <div
        style={{
          width: '2rem',
          height: '2rem',
          borderRadius: '0.5rem',
          background: `${color}18`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color,
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      <div>
        <div
          style={{
            fontSize: '1.25rem',
            fontWeight: 600,
            color: 'var(--text-primary)',
            lineHeight: 1,
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          {value}
        </div>
        <div
          style={{
            fontSize: '0.7rem',
            color: 'var(--text-muted)',
            marginTop: '0.2rem',
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
          }}
        >
          {label}
        </div>
      </div>
    </div>
  );
}

export default function StatsBar() {
  return (
    <div
      style={{
        display: 'flex',
        gap: '0.75rem',
        padding: '1rem 1.5rem',
        borderBottom: '1px solid var(--border-subtle)',
        overflowX: 'auto',
        flexWrap: 'wrap',
      }}
    >
      <StatCard
        icon={<Users size={16} />}
        label="Total Agents"
        value={STATS.totalAgents}
        color="oklch(0.65 0.20 250)"
      />
      <StatCard
        icon={<Clock size={16} />}
        label="Active Crons"
        value={STATS.activeCrons}
        color="oklch(0.72 0.18 145)"
      />
      <StatCard
        icon={<Briefcase size={16} />}
        label="Deals in Pipeline"
        value={STATS.dealsInPipeline}
        color="oklch(0.78 0.15 75)"
      />
      <StatCard
        icon={<TrendingUp size={16} />}
        label="VC Watchlist"
        value={STATS.vcWatchlist}
        color="oklch(0.72 0.17 160)"
      />
    </div>
  );
}
