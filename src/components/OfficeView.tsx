'use client';

import { useEffect, useState } from 'react';
import { AgentStatus, Firm } from '@/lib/data';

interface OfficeAgent {
  id: string;
  name: string;
  shortName: string;
  role: string;
  firm: Firm;
  initialStatus: AgentStatus;
}

const FLOOR_AGENTS: OfficeAgent[] = [
  { id: 'donna', name: 'Donna', shortName: 'D', role: 'Orchestrator', firm: 'infra', initialStatus: 'running' },
];

const PE_AGENTS: OfficeAgent[] = [
  { id: 'pe-analyst', name: 'PE Analyst', shortName: 'AN', role: 'Deal Scraping', firm: 'pe', initialStatus: 'idle' },
  { id: 'pe-associate', name: 'PE Associate', shortName: 'AS', role: 'Fin. Modeling', firm: 'pe', initialStatus: 'idle' },
  { id: 'pe-senior', name: 'Senior Assoc', shortName: 'SA', role: 'Research', firm: 'pe', initialStatus: 'idle' },
  { id: 'pe-md', name: 'MD', shortName: 'MD', role: 'Deal Review', firm: 'pe', initialStatus: 'idle' },
  { id: 'pe-partner', name: 'PE Partner', shortName: 'PP', role: 'Inv. Memos', firm: 'pe', initialStatus: 'idle' },
];

const VC_AGENTS: OfficeAgent[] = [
  { id: 'vc-scout', name: 'VC Scout', shortName: 'SC', role: 'Signals', firm: 'vc', initialStatus: 'idle' },
  { id: 'vc-analyst', name: 'VC Analyst', shortName: 'VA', role: 'Profiling', firm: 'vc', initialStatus: 'idle' },
  { id: 'vc-associate', name: 'VC Assoc', shortName: 'VS', role: 'Deep Dives', firm: 'vc', initialStatus: 'idle' },
  { id: 'vc-partner', name: 'VC Partner', shortName: 'VP', role: 'Inv. Memos', firm: 'vc', initialStatus: 'idle' },
];

const INFRA_AGENTS: OfficeAgent[] = [
  { id: 'backup', name: 'Backup', shortName: 'BK', role: 'Hourly Backup', firm: 'infra', initialStatus: 'running' },
  { id: 'watchdog', name: 'Watchdog', shortName: 'WD', role: 'Browser Monitor', firm: 'infra', initialStatus: 'idle' },
  { id: 'email', name: 'Email Mon', shortName: 'EM', role: 'Email Monitor', firm: 'infra', initialStatus: 'idle' },
  { id: 'heartbeat', name: 'Heartbeat', shortName: 'HB', role: 'System Health', firm: 'infra', initialStatus: 'running' },
];

const STATUS_EMOJI: Record<AgentStatus, string> = {
  idle: '💤',
  running: '⚡',
  completed: '✅',
};

const FIRM_ROOM_COLORS: Record<Firm, { bg: string; border: string; accent: string; label: string }> = {
  infra: {
    bg: 'oklch(0.12 0.02 250)',
    border: 'oklch(0.55 0.03 250 / 0.35)',
    accent: 'oklch(0.55 0.03 250)',
    label: 'SERVER ROOM',
  },
  pe: {
    bg: 'oklch(0.12 0.03 75)',
    border: 'oklch(0.78 0.15 75 / 0.3)',
    accent: 'oklch(0.78 0.15 75)',
    label: 'PE WAR ROOM',
  },
  vc: {
    bg: 'oklch(0.11 0.03 160)',
    border: 'oklch(0.72 0.17 160 / 0.3)',
    accent: 'oklch(0.72 0.17 160)',
    label: 'VC HUB',
  },
};

const ALL_AGENT_IDS = [
  'donna',
  'pe-analyst', 'pe-associate', 'pe-senior', 'pe-md', 'pe-partner',
  'vc-scout', 'vc-analyst', 'vc-associate', 'vc-partner',
  'backup', 'watchdog', 'email', 'heartbeat',
];

function useSimulatedStatuses() {
  const [statuses, setStatuses] = useState<Record<string, AgentStatus>>(() => {
    const initial: Record<string, AgentStatus> = {};
    ALL_AGENT_IDS.forEach((id) => {
      initial[id] = id === 'donna' || id === 'backup' || id === 'heartbeat' ? 'running' : 'idle';
    });
    return initial;
  });

  useEffect(() => {
    const cycle = () => {
      setStatuses((prev) => {
        const next = { ...prev };
        // Donna is always running
        next['donna'] = 'running';

        // Randomly cycle a few agents
        const randomIds = ALL_AGENT_IDS.filter((id) => id !== 'donna');
        const pick = randomIds[Math.floor(Math.random() * randomIds.length)];
        const states: AgentStatus[] = ['idle', 'running', 'completed'];
        const current = next[pick];
        const nextState = states[(states.indexOf(current) + 1) % states.length];
        next[pick] = nextState;

        return next;
      });
    };

    const interval = setInterval(cycle, 2500);
    return () => clearInterval(interval);
  }, []);

  return statuses;
}

interface DeskProps {
  agent: OfficeAgent;
  status: AgentStatus;
  isCenter?: boolean;
}

function Desk({ agent, status, isCenter }: DeskProps) {
  const firmColors = FIRM_ROOM_COLORS[agent.firm];
  const isRunning = status === 'running';

  const avatarSize = isCenter ? '3rem' : '2.25rem';
  const fontSize = isCenter ? '1.1rem' : '0.85rem';

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.35rem',
        padding: isCenter ? '0.75rem' : '0.5rem',
      }}
    >
      {/* Avatar */}
      <div style={{ position: 'relative' }}>
        <div
          className={isRunning ? 'desk-glow' : ''}
          style={{
            width: avatarSize,
            height: avatarSize,
            background: isRunning
              ? `oklch(0.72 0.18 145 / 0.12)`
              : `${firmColors.accent}12`,
            border: `2px solid ${isRunning ? 'oklch(0.72 0.18 145 / 0.6)' : firmColors.border}`,
            borderRadius: '0.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize,
            fontWeight: 600,
            color: isRunning ? 'oklch(0.72 0.18 145)' : firmColors.accent,
            transition: 'border-color 0.3s, color 0.3s',
          }}
        >
          {agent.shortName}
        </div>

        {/* Status bubble */}
        <div
          style={{
            position: 'absolute',
            top: '-6px',
            right: '-6px',
            fontSize: isCenter ? '0.8rem' : '0.65rem',
            lineHeight: 1,
          }}
        >
          {STATUS_EMOJI[status]}
        </div>
      </div>

      {/* Name */}
      <div
        style={{
          fontSize: '0.6rem',
          color: 'var(--text-secondary)',
          fontWeight: 500,
          textAlign: 'center',
          maxWidth: isCenter ? '80px' : '65px',
          lineHeight: 1.2,
        }}
      >
        {agent.name}
      </div>
      <div style={{ fontSize: '0.55rem', color: 'var(--text-muted)', textAlign: 'center' }}>
        {agent.role}
      </div>
    </div>
  );
}

interface RoomProps {
  title: string;
  agents: OfficeAgent[];
  statuses: Record<string, AgentStatus>;
  firmKey: Firm;
  style?: React.CSSProperties;
}

function Room({ title, agents, statuses, firmKey, style }: RoomProps) {
  const colors = FIRM_ROOM_COLORS[firmKey];
  const hasRunning = agents.some((a) => statuses[a.id] === 'running');

  return (
    <div
      style={{
        background: colors.bg,
        border: `1px solid ${hasRunning ? colors.border : 'var(--border)'}`,
        borderRadius: '0.875rem',
        padding: '0.875rem',
        transition: 'border-color 0.3s',
        ...style,
      }}
    >
      <div
        style={{
          fontSize: '0.6rem',
          fontWeight: 700,
          letterSpacing: '0.12em',
          color: colors.accent,
          textTransform: 'uppercase',
          marginBottom: '0.75rem',
          textAlign: 'center',
          borderBottom: `1px solid ${colors.border}`,
          paddingBottom: '0.5rem',
        }}
      >
        {title}
      </div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.25rem',
          justifyContent: 'center',
        }}
      >
        {agents.map((agent) => (
          <Desk key={agent.id} agent={agent} status={statuses[agent.id] || 'idle'} />
        ))}
      </div>
    </div>
  );
}

export default function OfficeView() {
  const statuses = useSimulatedStatuses();

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Header */}
      <div>
        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
          Live Activity
        </div>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>
          Agent Office
        </h2>
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', alignItems: 'center' }}>
        {[
          { emoji: '💤', label: 'Idle' },
          { emoji: '⚡', label: 'Running' },
          { emoji: '✅', label: 'Done' },
        ].map(({ emoji, label }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span style={{ fontSize: '0.75rem' }}>{emoji}</span>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{label}</span>
          </div>
        ))}
        <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginLeft: 'auto' }}>
          States update every 2.5s
        </div>
      </div>

      {/* Floor plan */}
      <div
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: '1rem',
          padding: '1.25rem',
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr',
          gridTemplateRows: 'auto auto',
          gap: '1rem',
          position: 'relative',
        }}
      >
        {/* Floor label */}
        <div
          style={{
            position: 'absolute',
            top: '0.5rem',
            left: '50%',
            transform: 'translateX(-50%)',
            fontSize: '0.6rem',
            color: 'var(--text-muted)',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          WAYPOINT HQ
        </div>

        {/* PE War Room — left */}
        <Room
          title="PE War Room"
          agents={PE_AGENTS}
          statuses={statuses}
          firmKey="pe"
          style={{ gridColumn: '1', gridRow: '1' }}
        />

        {/* The Floor — center */}
        <div
          style={{
            gridColumn: '2',
            gridRow: '1 / 3',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.5rem',
            minWidth: '140px',
          }}
        >
          <div
            style={{
              fontSize: '0.6rem',
              fontWeight: 700,
              letterSpacing: '0.12em',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              marginBottom: '0.25rem',
            }}
          >
            The Floor
          </div>
          {FLOOR_AGENTS.map((agent) => (
            <Desk
              key={agent.id}
              agent={agent}
              status={statuses[agent.id] || 'running'}
              isCenter
            />
          ))}

          {/* Decorative floor elements */}
          <div
            style={{
              marginTop: '0.75rem',
              padding: '0.5rem 0.75rem',
              background: 'var(--surface-2)',
              border: '1px solid var(--border)',
              borderRadius: '0.5rem',
              fontSize: '0.6rem',
              color: 'var(--text-muted)',
              textAlign: 'center',
              fontFamily: "'JetBrains Mono', monospace",
              lineHeight: 1.6,
            }}
          >
            <div style={{ color: 'oklch(0.72 0.18 145)', marginBottom: '0.2rem' }}>● ONLINE</div>
            <div>Sessions: 1</div>
            <div>Uptime: 99.9%</div>
          </div>
        </div>

        {/* VC Hub — right */}
        <Room
          title="VC Hub"
          agents={VC_AGENTS}
          statuses={statuses}
          firmKey="vc"
          style={{ gridColumn: '3', gridRow: '1' }}
        />

        {/* Server Room — bottom spanning full */}
        <div style={{ gridColumn: '1 / 4', gridRow: '2' }}>
          <Room
            title="Server Room"
            agents={INFRA_AGENTS}
            statuses={statuses}
            firmKey="infra"
          />
        </div>
      </div>

      {/* Status bar */}
      <div
        style={{
          display: 'flex',
          gap: '1rem',
          flexWrap: 'wrap',
          padding: '0.625rem 1rem',
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: '0.625rem',
          fontSize: '0.7rem',
          color: 'var(--text-muted)',
          fontFamily: "'JetBrains Mono', monospace",
        }}
      >
        <span>
          Running:{' '}
          <span style={{ color: 'oklch(0.72 0.18 145)' }}>
            {Object.values(statuses).filter((s) => s === 'running').length}
          </span>
        </span>
        <span>
          Idle:{' '}
          <span style={{ color: 'var(--text-secondary)' }}>
            {Object.values(statuses).filter((s) => s === 'idle').length}
          </span>
        </span>
        <span>
          Done:{' '}
          <span style={{ color: 'oklch(0.65 0.20 250)' }}>
            {Object.values(statuses).filter((s) => s === 'completed').length}
          </span>
        </span>
        <span style={{ marginLeft: 'auto' }}>
          Total:{' '}
          <span style={{ color: 'var(--text-primary)' }}>{ALL_AGENT_IDS.length}</span>
        </span>
      </div>
    </div>
  );
}
