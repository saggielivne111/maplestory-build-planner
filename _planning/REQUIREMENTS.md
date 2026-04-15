# MapleStory Build Planner — Requirements

## Overview
A web app that provides SP (Skill Point) and AP (Ability Point) build guides for Pre-Big Bang Classic MapleStory. Users can browse by class and build variant, or jump directly to their current level.

---

## Version
**Pre-Big Bang Classic MapleStory** (MapleLegends-style, not modern GMS)

---

## Classes Supported (v1)
All 5 base classes:
1. Warrior
2. Magician
3. Bowman
4. Thief
5. Pirate

---

## Build Data (to be researched from community guides)
For each class:
- **AP build variants** — job-specific options (e.g. Warrior: Dexless / Low DEX / High DEX)
- **AP rule** — simple stat rule per variant (e.g. "DEX stays at 4, all AP → STR")
- **SP build** — level-by-level skill point allocation, broken by job tier (1st / 2nd / 3rd / 4th job)
- **4th job weapon branching** where applicable (e.g. Warrior: 1H+Shield vs 2H Sword)

Data source: research from community guides (e.g. MapleLegends forums)

---

## App Flow

### Mode 1: Full Browse
1. User selects a class (class card grid)
2. User selects AP build variant (tabs: e.g. Dexless / Low DEX / High DEX)
3. AP Rule box is shown explaining the stat distribution rule
4. Level-by-level SP build guide is shown, broken into job tiers
5. User can check off levels as they progress (progress tracker)

### Mode 2: Quick Start
- User enters their current level
- App jumps directly to the relevant section of the SP guide (starting from their level)
- Useful for players who are mid-game and need to know what to do next

---

## Progress Tracker
- Each level row has a checkbox
- Completed rows are crossed out (strikethrough) and dimmed (opacity 0.45)
- Progress is saved in localStorage so it persists on refresh

---

## Visual Style
Mixed design based on 3 previews:
- **Sizing:** Build #1 — large card sizes, spacious row padding
- **Colors + Fonts:** Build #2 — dark navy background (#080c14), cyan/blue accents (#58c4f6), Rajdhani (headers) + Inter (body)
- **AP Box:** Build #3 — dedicated AP rule explanation box with left border accent
- **Completed rows:** Build #3 — strikethrough + dimmed opacity for checked levels

Key colors:
- Background: #080c14
- Surface: #0d1117
- Border: #1e3a5f
- Accent: #58c4f6 (cyan blue)
- Text: #cdd6f4
- SP points: #a6e3a1 (green)
- Active/Hover: #111827

---

## Responsive Design
- Fully responsive — works on desktop and mobile web
- Mobile: class grid stacks to 2-3 columns, table rows reflow for small screens
- Touch-friendly checkboxes and tap targets
- Same feature set on all screen sizes

---

## Tech Stack
- Next.js (React)
- TypeScript
- Tailwind CSS
- localStorage for progress persistence

---

## Out of Scope (v1)
- User accounts / cloud saves
- Images for skills
- Skill tooltips / descriptions
- Shareable build links
- Sub-classes / job advancements (e.g. Hero vs Paladin vs Dark Knight) — can add in v2
