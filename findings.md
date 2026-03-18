# Findings — Waypoint Mission Control

## Agent Hierarchy

### Donna (Orchestrator)
- Model: Claude Sonnet 4.6
- Role: Main Session / Orchestrator
- Firm: Infra (slate badge)

### PE Firm Agents
- Analyst: GPT-5.4, Daily deal scraping
- Associate: GPT-5.4, Financial modeling
- Senior Associate: GPT-5.4, Research + NDA drafts
- Managing Director: GPT-5.4, Deal review
- Partner: Claude Sonnet 4.6, Investment memos → Yhanic

### VC Firm Agents
- Scout: GPT-5.4, Signal monitoring
- Analyst: GPT-5.4, Company profiling
- Associate: GPT-5.4, Deep dives
- Partner: Claude Sonnet 4.6, Investment memos → Yhanic

## Cron Schedule Data

### Infrastructure (slate)
- Hourly Backup: every :30
- Browser Watchdog: every :00
- Email Monitor: every 2h
- Heartbeat Check: every 2h
- WhatsApp Sync: every 3h
- Hippocampus Memory: every 3h
- Morning Brief: 8AM daily
- Evening Brief: 9PM daily
- Daily Self-Reflection: 2AM daily

### PE Firm (amber — coming soon)
- PE Analyst Deal Scraping: 7AM daily
- PE Associate Financial Models: 8AM daily
- PE Senior Associate Research: 9AM daily
- PE Partner Investment Memos: 10AM daily

### VC Firm (emerald — coming soon)
- VC Scout Signal Monitor: 6AM daily
- VC Analyst Company Profiling: 8AM daily
- VC Partner Investment Memos: 11AM daily

### Stock/Research (blue)
- Hedge Fund Associate: 7AM weekdays
- Topic Monitor: 8AM + 4PM daily
- LinkedIn Post Draft: 10AM daily
- Last30 Research: 10AM Sundays

## Design Tokens (oklch)
- Background: oklch(0.09 0 0) — near black
- Surface: oklch(0.12 0 0) — card bg
- Border: oklch(0.18 0 0) — subtle border
- Text primary: oklch(0.95 0 0)
- Text muted: oklch(0.55 0 0)
- Accent blue (GPT): oklch(0.65 0.2 250)
- Accent purple (Claude): oklch(0.65 0.18 290)
- Amber (PE): oklch(0.75 0.15 75)
- Emerald (VC): oklch(0.72 0.17 160)
- Slate (Infra): oklch(0.55 0.03 250)
- Green (running): oklch(0.72 0.18 145)
