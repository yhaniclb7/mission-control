'use client';

import { useState } from 'react';
import { X, Clock, CheckCircle, AlertCircle, Timer } from 'lucide-react';
import { CRON_JOBS, CronJob, CronCategory } from '@/lib/data';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const HOURS = Array.from({ length: 24 }, (_, i) => i);

const CATEGORY_COLORS: Record<CronCategory, string> = {
  infra: 'oklch(0.55 0.03 250)',
  pe: 'oklch(0.78 0.15 75)',
  vc: 'oklch(0.72 0.17 160)',
  stock: 'oklch(0.65 0.20 210)',
};

const CATEGORY_BG: Record<CronCategory, string> = {
  infra: 'oklch(0.55 0.03 250 / 0.15)',
  pe: 'oklch(0.78 0.15 75 / 0.12)',
  vc: 'oklch(0.72 0.17 160 / 0.12)',
  stock: 'oklch(0.65 0.20 210 / 0.12)',
};

const CATEGORY_LABELS: Record<CronCategory, string> = {
  infra: 'Infrastructure',
  pe: 'PE Firm',
  vc: 'VC Firm',
  stock: 'Stock / Research',
};

function statusIcon(status?: string) {
  if (status === 'success') return <CheckCircle size={14} style={{ color: 'oklch(0.72 0.18 145)' }} />;
  if (status === 'failed') return <AlertCircle size={14} style={{ color: 'oklch(0.65 0.20 25)' }} />;
  return <Timer size={14} style={{ color: 'oklch(0.55 0.03 250)' }} />;
}

function JobDrawer({ job, onClose }: { job: CronJob; onClose: () => void }) {
  const color = CATEGORY_COLORS[job.category];
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        right: 0,
        bottom: 0,
        width: 'min(380px, 100vw)',
        background: 'var(--surface)',
        borderLeft: '1px solid var(--border)',
        zIndex: 200,
        padding: '1.5rem',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem',
        boxShadow: '-8px 0 32px oklch(0 0 0 / 0.4)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <span
            style={{
              fontSize: '0.65rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color,
              display: 'block',
              marginBottom: '0.3rem',
            }}
          >
            {CATEGORY_LABELS[job.category]}
          </span>
          <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            {job.name}
          </h3>
        </div>
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--text-muted)',
            padding: '0.25rem',
            borderRadius: '0.25rem',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <X size={18} />
        </button>
      </div>

      <div style={{ background: 'var(--surface-2)', borderRadius: '0.625rem', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <div>
          <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Schedule</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            <Clock size={13} />
            {job.schedule}
          </div>
        </div>

        {job.comingSoon && (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              background: `${color}15`,
              border: `1px solid ${color}30`,
              borderRadius: '0.375rem',
              padding: '0.3rem 0.625rem',
              width: 'fit-content',
            }}
          >
            <Timer size={12} style={{ color }} />
            <span style={{ fontSize: '0.7rem', color, fontWeight: 500 }}>Scheduled — Coming Soon</span>
          </div>
        )}

        {!job.comingSoon && (
          <div>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Last Run</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              {statusIcon(job.lastStatus)}
              {job.lastRun || 'Never'}
            </div>
          </div>
        )}
      </div>

      <div>
        <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Description</div>
        <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          {job.description}
        </p>
      </div>
    </div>
  );
}

function CronPill({ job, onClick }: { job: CronJob; onClick: () => void }) {
  const [hovered, setHovered] = useState(false);
  const color = CATEGORY_COLORS[job.category];
  const bg = CATEGORY_BG[job.category];

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? `${color}25` : bg,
        border: `1px solid ${color}40`,
        borderRadius: '0.25rem',
        padding: '0.1rem 0.4rem',
        cursor: 'pointer',
        width: '100%',
        textAlign: 'left',
        marginBottom: '2px',
        opacity: job.comingSoon ? 0.7 : 1,
        transition: 'background 0.1s',
        display: 'block',
      }}
    >
      <span
        style={{
          fontSize: '0.6rem',
          color,
          fontWeight: 500,
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          display: 'block',
          fontFamily: "'JetBrains Mono', monospace",
        }}
      >
        {job.name}
        {job.comingSoon ? ' ·' : ''}
      </span>
    </button>
  );
}

export default function CalendarView() {
  const [selectedJob, setSelectedJob] = useState<CronJob | null>(null);

  // For each (day, hour) cell, find which jobs run there
  function getJobsForCell(dayIdx: number, hour: number): CronJob[] {
    return CRON_JOBS.filter((job) => {
      const matchesHour = job.hours.includes(hour);
      const matchesDay = job.days.length === 0 || job.days.includes(dayIdx);
      return matchesHour && matchesDay;
    });
  }

  return (
    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Header */}
      <div>
        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
          Cron Schedule
        </div>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>
          Weekly Grid
        </h2>
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        {(Object.keys(CATEGORY_LABELS) as CronCategory[]).map((cat) => (
          <div key={cat} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <div
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '2px',
                background: CATEGORY_COLORS[cat],
                opacity: 0.8,
              }}
            />
            <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
              {CATEGORY_LABELS[cat]}
              {(cat === 'pe' || cat === 'vc') && (
                <span style={{ color: 'var(--text-muted)', marginLeft: '0.25rem' }}>(coming soon)</span>
              )}
            </span>
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div style={{ overflowX: 'auto', borderRadius: '0.75rem', border: '1px solid var(--border)' }}>
        <table style={{ borderCollapse: 'collapse', width: '100%', minWidth: '900px' }}>
          <thead>
            <tr>
              <th
                style={{
                  width: '52px',
                  padding: '0.5rem',
                  background: 'var(--surface)',
                  borderBottom: '1px solid var(--border)',
                  borderRight: '1px solid var(--border)',
                  position: 'sticky',
                  left: 0,
                  zIndex: 10,
                }}
              />
              {DAYS.map((day) => (
                <th
                  key={day}
                  style={{
                    padding: '0.5rem 0.75rem',
                    background: 'var(--surface)',
                    borderBottom: '1px solid var(--border)',
                    borderRight: '1px solid var(--border-subtle)',
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    color: 'var(--text-secondary)',
                    textAlign: 'left',
                  }}
                >
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {HOURS.map((hour) => (
              <tr key={hour}>
                {/* Hour label */}
                <td
                  style={{
                    padding: '0.25rem 0.5rem',
                    background: 'var(--surface)',
                    borderRight: '1px solid var(--border)',
                    borderBottom: '1px solid var(--border-subtle)',
                    fontSize: '0.65rem',
                    fontFamily: "'JetBrains Mono', monospace",
                    color: 'var(--text-muted)',
                    textAlign: 'right',
                    whiteSpace: 'nowrap',
                    verticalAlign: 'top',
                    paddingTop: '0.35rem',
                    position: 'sticky',
                    left: 0,
                    zIndex: 5,
                  }}
                >
                  {String(hour).padStart(2, '0')}:00
                </td>

                {/* Day cells */}
                {DAYS.map((day, dayIdx) => {
                  const jobs = getJobsForCell(dayIdx, hour);
                  return (
                    <td
                      key={day}
                      style={{
                        padding: '0.2rem 0.3rem',
                        borderRight: '1px solid var(--border-subtle)',
                        borderBottom: '1px solid var(--border-subtle)',
                        verticalAlign: 'top',
                        minWidth: '110px',
                        minHeight: '32px',
                        background: jobs.length > 0 ? 'var(--surface-2)' : 'transparent',
                      }}
                    >
                      {jobs.map((job) => (
                        <CronPill
                          key={job.id}
                          job={job}
                          onClick={() => setSelectedJob(job)}
                        />
                      ))}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Side drawer */}
      {selectedJob && (
        <>
          <div
            onClick={() => setSelectedJob(null)}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'oklch(0 0 0 / 0.4)',
              zIndex: 199,
            }}
          />
          <JobDrawer job={selectedJob} onClose={() => setSelectedJob(null)} />
        </>
      )}
    </div>
  );
}
