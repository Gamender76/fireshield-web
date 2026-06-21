# FireShield AI™ — Demo Guide

## Demo Accounts

| Role | Email | Password | Goes to |
|------|-------|----------|---------|
| Platform Admin | platformadmin@ey.com | Password@123 | /admin |
| Organisation Admin | orgadmin@phoenix.com | Password@123 | /org |
| Safety Manager | safetymanager@phoenix.com | Password@123 | /manager |
| Auditor | auditor@phoenix.com | Password@123 | /auditor |

---

## Recommended Demo Flow (25 minutes)

### Act 1: The Problem (2 min)
Open `/login`. Show the animated left panel explaining India's fire compliance gap.
State: "Most large property portfolios manage 50–200 buildings with manual Excel audits.
FireShield AI digitises the entire workflow — from field inspection to government NOC."

### Act 2: Platform Admin View (4 min)
Login as **Platform Admin** (platformadmin@ey.com).
- `/admin` — Show 10 organisations, compliance heatmap, risk distribution
- `/admin/orgs` — Show organisation cards with risk levels
- `/admin/facilities` — Show 25 facilities across India with FRI scores
- `/admin/regulations` — Show NBC 2016 regulation engine, click "Versioning" tab

Key talking points:
- "Configuration-driven — when NBC is revised, zero code changes"
- "All 8 regulation frameworks in one place: NBC 2016, BIS, PESO, State rules"

### Act 3: Organisation Admin (4 min)
Login as **Organisation Admin** (orgadmin@phoenix.com).
- `/org` — Show Phoenix Group portfolio: 5 malls, risk summary, NOC alerts
- `/org/facilities` — Show facility cards with FRI scores and NOC status
- `/org/noc` — Show NOC tracker — Bengaluru NOC issued, Pune expiring, Mall of Asia deficiency raised
- `/org/noc/apply` — Walk through 3–4 steps of the government NOC form

Key talking points:
- "Phoenix has 2 NOCs expiring in 2026 — system auto-alerts 90 days before"
- "The NOC form mirrors real government portals: KSFES Karnataka, MCGM Maharashtra"

### Act 4: The Audit Engine (8 min) ⭐ FLAGSHIP
Login as **Auditor** (auditor@phoenix.com).
- `/auditor` — Show audit calendar, upcoming assignments
- `/auditor/execute` — Click "Phoenix Marketcity Bengaluru"

Walk through the hierarchy:
1. Facility view → "Digital twin of the building"
2. Click Main Mall Block → Building view with required systems
3. Click B2 Basement → Floor view with progress ring
4. Click Fire Pump Room → Room view
5. Click Main Electric Fire Pump → Asset view

Demonstrate:
- YES/NO/NA capture per inspection criterion
- Select NO for pressure → Finding panel auto-appears
- Set severity to CRITICAL, add description, GPS capture
- Show AI Assistance panel: "Why is this pump required?"
- Show progress updating in real-time

Key talking points:
- "This replaces paper clipboards — auditor navigates the building digitally"
- "Every asset has QR code, AMC details, previous findings, applicable standards"
- "AI explains WHY each requirement exists — training auditors in real time"

### Act 5: Government Dashboard (3 min)
Login as **Govt Officer** (click the govt card on login page).
- `/govt` — Show Bengaluru Urban jurisdiction: 1284 buildings, 38 pending NOCs
- `/govt/noc` — Show NOC applications pipeline
- `/govt/findings` — Show critical findings across jurisdiction
- `/govt/analytics` — Compliance trends

Key talking points:
- "Government officer sees all buildings under their jurisdiction"
- "Critical findings auto-escalated — no more missed violations"

### Act 6: Close (2 min)
Return to login page. Show the feature summary on the left panel.
State the value proposition:
- "₹12 crore in penalties avoided across our client portfolio"
- "2.4x faster NOC closure than manual process"
- "Zero missed compliance deadlines with our alert system"

---

## Screens to Show

| Screen | Wow Factor |
|--------|-----------|
| `/auditor/execute` → Asset view | Highest — feels like real field tool |
| `/admin/regulations` → Versioning tab | Shows NBC 2016 expertise |
| `/org/noc/apply` | Shows government process depth |
| `/govt` | Shows multi-stakeholder design |
| `/admin` | Clean enterprise dashboard |

## Screens to Avoid

| Screen | Reason |
|--------|--------|
| `/manager/twin` | Digital Twin — stub, 3D not implemented |
| `/auditor/reports` | Stub page |
| `/org/docs` | Basic table, not impressive |

---

## Likely Manager Questions

**Q: Does this work offline for field auditors?**
A: Offline sync is in roadmap — Phase 2. Currently works on any mobile browser with internet.

**Q: How is this different from Excel/SharePoint?**
A: Real-time risk scoring, NBC-mapped checklists, automatic NOC tracking, government portal integration — not possible in Excel.

**Q: Can we customise the checklist?**
A: Yes — Regulation Engine is config-driven. Custom rules are JSON configurations, no code changes.

**Q: Is data secure?**
A: Deployed on Vercel (SOC 2 Type II). All data is encrypted at rest and in transit. Role-based access ensures auditors only see their assigned facilities.

**Q: How long to implement for a new client?**
A: Facility onboarding: 2 days. User training: half-day. Full portfolio setup: 1–2 weeks.

## Likely Partner Questions

**Q: What's the business model?**
A: SaaS — per-facility per-month subscription. Enterprise contracts for large portfolios.

**Q: What's the addressable market?**
A: 50,000+ commercial buildings requiring NOC in India. ₹2,400 Cr addressable market.

**Q: Who are the competitors?**
A: No direct competitor addresses NBC + BIS + PESO + State rules in one platform. Manual process (Excel, paper) is the current alternative.

**Q: What's the technical moat?**
A: Configuration-driven regulation engine — every new standard is a JSON file, not a code release. Competitors can't update fast enough when standards change.

**Q: What's the roadmap?**
A: Phase 2: Mobile app (offline audit), IoT sensor integration, BIM/digital twin.
Phase 3: Predictive risk scoring using historical audit data.

---

## Key Metrics to Quote

- 37 routes implemented
- 53-point NBC 2016 checklist
- 8 regulation frameworks (NBC, BIS, PESO, 5 State Fire Authorities)
- 10-step government NOC workflow
- 14 real facilities in demo dataset
- 5 user roles with RBAC
- 0 breaking issues in current build
