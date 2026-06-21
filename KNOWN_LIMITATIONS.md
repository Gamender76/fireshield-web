# Known Limitations — FireShield AI™ Demo

## By Design (Demo Environment)

| Limitation | Impact | Workaround |
|-----------|--------|-----------|
| No real backend | All data is mock | Present as "demo environment" |
| No database | Data resets on server restart | LocalStorage persists auth session |
| No file uploads | Document upload = simulated | Show the upload UI; skip actual file selection |
| No real OTP | Hardcoded demo OTP: 123456 | Enter 123456 in the OTP field |
| No PDF generation | Report download = alert | Describe the report format verbally |
| No real email/SMS | Notifications are mock | Demo the notification list in the UI |

## Technical Limitations

| Item | Notes |
|------|-------|
| Digital Twin (/manager/twin) | Stub page — 3D visualization not implemented |
| Mobile offline | No service worker / IndexedDB sync |
| Real-time alerts | No WebSocket — notifications are static |
| Chart data | Recharts with static mock data |
| Map view | Coordinates shown, no interactive map |

## Screens to Avoid in Demo

| Route | Reason |
|-------|--------|
| /manager/twin | Shows "Coming Soon" placeholder |
| /auditor/reports | Basic stub |
| /org/docs | Plain table, minimal functionality |

## Future Roadmap

**Phase 2 (Post-MVP)**
- Mobile app with offline audit sync
- Real database (PostgreSQL + Prisma)
- File upload (S3 / Cloudflare R2)
- PDF report generation (Puppeteer)
- Email notifications (SendGrid)
- Real OTP (Twilio)

**Phase 3**
- BIM / Digital Twin integration
- IoT sensor live feed
- Predictive risk scoring (ML)
- Government portal API integration (direct NOC submission)
- WhatsApp notifications

**Phase 4**
- Multi-language support (Hindi, Tamil, Kannada)
- Offline-first mobile app (PWA)
- AI document extraction (OCR for uploaded certificates)
- Automated compliance monitoring
