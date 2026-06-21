# FireShield AI™ — Enterprise Fire Safety Platform

India's first AI-powered fire safety audit and compliance management platform, built on NBC 2016, BIS Standards, PESO Rules, and State Fire Service requirements.

---

## Quick Start

```bash
npm install
npm run dev
# Open http://localhost:3000
```

## Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Platform Admin | platformadmin@ey.com | Password@123 |
| Organisation Admin | orgadmin@phoenix.com | Password@123 |
| Safety Manager | safetymanager@phoenix.com | Password@123 |
| Auditor | auditor@phoenix.com | Password@123 |

Or click any role card on the login page for instant access.

---

## Tech Stack

- **Framework**: Next.js (App Router) + React 19 + TypeScript 5
- **Styling**: Tailwind CSS v4
- **Charts**: Recharts
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## Project Structure

```
app/               # Routes (Next.js App Router)
  admin/           # Platform Admin module
  org/             # Organisation Admin module
  manager/         # Safety Manager module
  auditor/         # Auditor module
  govt/            # Government Officer module
components/        # Shared UI components
lib/
  context/         # AuthContext (role-based auth)
  data/            # Mock data (mockData.ts, auditExecutionData.ts)
  engine/          # Regulation, Checklist, Recommendation engines
public/assets/regulations/  # NBC 2016 / BIS / PESO / State rules (JSON)
```

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for full deployment guide.

## Modules

| Module | Description |
|--------|-------------|
| Platform Admin | Manage organisations, users, facilities, platform settings |
| Organisation Admin | Facility portfolio, NOC applications, team management |
| Safety Manager | Facility overview, CAPA tracking, equipment registry |
| Auditor | Field audit execution, checklist, findings, AI assistance |
| Regulation Engine | NBC 2016 rules, BIS standards, versioning, checklist templates |
| NOC Workflow | 10-step government-grade NOC application → NOC tracker |
| Government Dashboard | Jurisdiction view, NOC approvals, critical findings |

---

Built for fire safety professionals across India.
