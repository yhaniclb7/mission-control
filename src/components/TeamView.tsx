'use client';

import { useState } from 'react';
import { AGENTS, Agent, AgentStatus } from '@/lib/data';

const MODEL_COLORS: Record<string, string> = {
  claude: 'oklch(0.68 0.18 290)',
  gpt: 'oklch(0.65 0.20 250)',
};

const FIRM_COLORS: Record<string, string> = {
  pe: 'oklch(0.78 0.15 75)',
  vc: 'oklch(0.72 0.17 160)',
  infra: 'oklch(0.55 0.03 250)',
};

const FIRM_LABELS: Record<string, string> = {
  pe: 'PE',
  vc: 'VC',
  infra: 'INFRA',
};

const STATUS_CONFIG: Record<AgentStatus, { color: string; label: string; pulse: boolean }> = {
  idle: { color: 'oklch(0.45 0 0)', label: 'Idle', pulse: false },
  running: { color: 'oklch(0.72 0.18 145)', label: 'Running', pulse: true },
  completed: { color: 'oklch(0.65 0.20 250)', label: 'Done', pulse: false },
};

interface AgentCardProps {
  agent: Agent;
  isRoot?: boolean;
}

function AgentCard({ agent, isRoot }: AgentCardProps) {
  const [hovered, setHovered] = useState(false);
  const modelColor = MODEL_COLORS[agent.modelType];
  const firmColor = FIRM_COLORS[agent.firm];
  const statusConfig = STATUS_CONFIG[agent.status];

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: isRoot ? 'oklch(0.14 0.02 290 / 0.6)' : 'var(--surface)',
          border: `1px solid ${isRoot ? 'oklch(0.68 0.18 290 / 0.4)' : 'var(--border)'}`,
          borderRadius: '0.75rem',
          padding: '0.875rem 1rem',
          width: isRoot ? '220px' : '190px',
          cursor: 'default',
          transition: 'transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease',
          transform: hovered ? 'translateY(-2px)' : 'translateY(0)',
          boxShadow: hovered
            ? '0 8px 24px oklch(0 0 0 / 0.4)'
            : '0 2px 8px oklch(0 0 0 / 0.2)',
          userSelect: 'none',
        }}
      >
        {/* Status dot */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <div
              className={statusConfig.pulse ? 'pulse-dot' : ''}
              style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                background: statusConfig.color,
                flexShrink: 0,
              }}
            />
            <span style={{ fontSize: '0.65rem', color: statusConfig.color, fontWeight: 500, letterSpacing: '0.04em' }}>
              {statusConfig.label}
            </span>
          </div>
          {/* Firm badge */}
          <span
            style={{
              fontSize: '0.6rem',
              fontWeight: 600,
              letterSpacing: '0.08em',
              color: firmColor,
              background: `${firmColor}15`,
              border: `1px solid ${firmColor}30`,
              borderRadius: '0.25rem',
              padding: '0.1rem 0.35rem',
            }}
          >
            {FIRM_LABELS[agent.firm]}
          </span>
        </div>

        {/* Name */}
        <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
          {agent.name}
        </div>
        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
          {agent.role}
        </div>

        {/* Model badge */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.3rem',
            background: `${modelColor}12`,
            border: `1px solid ${modelColor}25`,
            borderRadius: '0.375rem',
            padding: '0.2rem 0.5rem',
          }}
        >
          <div
            style={{
              width: '5px',
              height: '5px',
              borderRadius: '50%',
              background: modelColor,
            }}
          />
          <span style={{ fontSize: '0.65rem', color: modelColor, fontWeight: 500, fontFamily: "'JetBrains Mono', monospace" }}>
            {agent.model}
          </span>
        </div>
      </div>

      {/* Tooltip on hover */}
      {hovered && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            marginTop: '0.5rem',
            background: 'oklch(0.17 0 0)',
            border: '1px solid var(--border)',
            borderRadius: '0.5rem',
            padding: '0.625rem 0.875rem',
            width: '220px',
            zIndex: 100,
            boxShadow: '0 8px 24px oklch(0 0 0 / 0.5)',
            pointerEvents: 'none',
          }}
        >
          <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            {agent.responsibilities}
          </div>
        </div>
      )}
    </div>
  );
}

function GroupSection({
  label,
  agents,
  color,
}: {
  label: string;
  agents: Agent[];
  color: string;
}) {
  return (
    <div
      style={{
        background: `${color}06`,
        border: `1px solid ${color}20`,
        borderRadius: '1rem',
        padding: '1.25rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem',
      }}
    >
      <div
        style={{
          fontSize: '0.7rem',
          fontWeight: 600,
          letterSpacing: '0.1em',
          color,
          textTransform: 'uppercase',
          borderBottom: `1px solid ${color}25`,
          paddingBottom: '0.5rem',
          width: '100%',
          textAlign: 'center',
        }}
      >
        {label}
      </div>

      {/* Agent cards in a grid */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.75rem',
          justifyContent: 'center',
        }}
      >
        {agents.map((agent) => (
          <AgentCard key={agent.id} agent={agent} />
        ))}
      </div>
    </div>
  );
}

export default function TeamView() {
  const donna = AGENTS.find((a) => a.id === 'donna')!;
  const peAgents = AGENTS.filter((a) => a.firm === 'pe');
  const vcAgents = AGENTS.filter((a) => a.firm === 'vc');

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
      {/* Header */}
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
          Agent Hierarchy
        </div>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>
          Waypoint Team
        </h2>
      </div>

      {/* Root node: Donna */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0' }}>
        <AgentCard agent={donna} isRoot />

        {/* Vertical connector */}
        <div style={{ width: '1px', height: '2rem', background: 'var(--border)' }} />

        {/* Horizontal bar spanning both groups */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-start', gap: '2rem' }}>
          {/* Left arm to PE */}
          <div style={{ position: 'absolute', top: 0, left: '25%', right: '25%', height: '1px', background: 'var(--border)' }} />

          {/* PE Connector down */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ width: '1px', height: '1.5rem', background: 'var(--border)' }} />
            <GroupSection
              label="Waypoint PE Firm"
              agents={peAgents}
              color="oklch(0.78 0.15 75)"
            />
          </div>

          {/* VC Connector down */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ width: '1px', height: '1.5rem', background: 'var(--border)' }} />
            <GroupSection
              label="Waypoint VC Firm"
              agents={vcAgents}
              color="oklch(0.72 0.17 160)"
            />
          </div>
        </div>
      </div>

      {/* Legend */}
      <div
        style={{
          display: 'flex',
          gap: '1.5rem',
          flexWrap: 'wrap',
          justifyContent: 'center',
          padding: '0.75rem 1.25rem',
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: '0.625rem',
        }}
      >
        {[
          { label: 'Claude Sonnet 4.6', color: MODEL_COLORS.claude },
          { label: 'GPT-5.4', color: MODEL_COLORS.gpt },
          { label: 'PE Firm', color: FIRM_COLORS.pe },
          { label: 'VC Firm', color: FIRM_COLORS.vc },
          { label: 'Infrastructure', color: FIRM_COLORS.infra },
        ].map(({ label, color }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '2px', background: color }} />
            <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
