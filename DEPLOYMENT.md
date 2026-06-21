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

## Post-Deployment Checklist

- [ ] Verify login with all 4 demo accounts
- [ ] Check `/admin` dashboard loads with data
- [ ] Check `/auditor/execute` loads facility selector
- [ ] Check `/org/noc/apply` loads NOC form
- [ ] Check `/admin/regulations` Versioning tab
- [ ] Verify navigation works for all 5 roles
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
