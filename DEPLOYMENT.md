# Deployment Guide — FireShield AI™

## Recommended: Vercel

### 1-Click Deploy

1. Push code to GitHub
2. Visit [vercel.com](https://vercel.com) → Import Project → Select your repo
3. Framework: **Next.js** (auto-detected)
4. Click **Deploy**

### Manual CLI Deploy

```bash
npm install -g vercel
vercel login
vercel --prod
```

### Environment Variables

No environment variables are required for the demo build (all data is frontend-only mock data).

For production with a real backend, set:

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_API_URL` | Backend API base URL |
| `NEXT_PUBLIC_APP_ENV` | `production` / `staging` / `demo` |

### Build Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Local development (port 3000) |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | ESLint check |

### Output Directory

`.next` (auto-configured for Vercel)

### Vercel Configuration

`vercel.json` is included at the project root. Deploys to Mumbai region (`bom1`) by default.

---

## Alternative: Netlify

```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod --dir=.next
```

Note: For Netlify, add `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

---

## Alternative: Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
docker build -t fireshield-ai .
docker run -p 3000:3000 fireshield-ai
```

---

## Demo Accounts

| Role | Email | Password |
|---|---|---|
| Platform Admin | platformadmin@ey.com | Password@123 |
| Org Admin | orgadmin@phoenix.com | Password@123 |
| Safety Manager | safetymanager@phoenix.com | Password@123 |
| Auditor | auditor@phoenix.com | Password@123 |

Government Officer: log in as any above user, navigate to `/govt` directly.

## Recommended Demo Flow

1. **Platform Admin** → `/admin` → Industry Analytics tab → Compliance heatmap
2. **Org Admin** → `/org/docs` → "Analyse & Upload" → AI 5-step pipeline
3. **Org Admin** → `/org/team` → "+ Add Member" → 3-step create user workflow
4. **Org Admin** → `/org/noc/apply` → 5-step NOC application form
5. **Safety Manager** → `/manager` → switch facilities → Systems tab
6. **Auditor** → `/auditor/execute` → drill to asset → mark YES/NO/NA → Standard Checklist tab → Audit Summary → Report Preview → Print

## Post-Deployment Checklist

- [ ] Verify login with all 4 demo accounts
- [ ] Check `/admin` → Industry tab renders all 7 sectors
- [ ] Check `/auditor/execute` → asset inspection + compliance scores at building/floor level
- [ ] Check `/org/docs` → AI pipeline triggers on "Analyse & Upload"
- [ ] Check `/org/team` → Create User modal completes all 3 steps
- [ ] Check `/org/noc/apply` → completes all 5 steps to acknowledgement
- [ ] Check `/admin/regulations` → Regulation Engine tabs load
- [ ] Verify Report Preview modal prints cleanly
- [ ] Check mobile responsiveness on login page

---

## Demo URL Structure

After deployment, share these links:

| Path | Description |
|------|-------------|
| `/login` | Main login page |
| `/admin` | Platform Admin dashboard |
| `/org` | Organisation Admin dashboard |
| `/manager` | Safety Manager dashboard |
| `/auditor/execute` | Live Audit Execution Engine |
| `/org/noc/apply` | Government NOC Application |
| `/admin/regulations` | Regulation Engine (NBC 2016) |
| `/govt` | Government Officer dashboard |
