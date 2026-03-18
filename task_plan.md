# Task Plan — Waypoint Mission Control

## Goal
Build a full Next.js 15 dashboard called "Waypoint Mission Control" with three views:
1. Team (org chart)
2. Calendar (cron schedule grid)
3. Office (2D pixel-art floor plan)

## Tech Stack
- Next.js 15 + TypeScript + Tailwind v4
- oklch dark theme (Linear/Vercel aesthetic)
- Lucide icons, Inter font
- Deploy to GitHub: yhaniclb7/mission-control

## Phases

| Phase | Status | Description |
|-------|--------|-------------|
| 1. Init | pending | Create Next.js app + configure deps |
| 2. Layout | pending | Top nav, stats bar, tab navigation |
| 3. Team View | pending | Org chart with agent cards |
| 4. Calendar View | pending | Weekly cron grid with side drawer |
| 5. Office View | pending | Pixel-art floor plan with simulated states |
| 6. Build + Verify | pending | npm run build, ls -R src |
| 7. GitHub Push | pending | gh repo create + push |

## Key Decisions
- Use Next.js App Router
- All data is hardcoded mock data
- oklch() colors exclusively, never bootstrap blue
- CSS/div grid for office (NOT canvas)
- Agents cycle through simulated states every few seconds

## Files Created
- task_plan.md ✓
- findings.md ✓
- progress.md ✓

## Errors Encountered
| Error | Attempt | Resolution |
|-------|---------|------------|
| (none yet) | | |
