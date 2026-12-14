# EXISTING_FUNCTIONALITY.md — Jayavel Wedding Events & Catering

## 1. Frontend Architecture
- **Framework**: React 18.3.1 + Vite 6.0.5 + React Router DOM 7.1.1
- **3D & Animation**: Three.js 0.170.0, `@react-three/fiber`, `@react-three/drei`, `gsap`, `framer-motion`
- **Icons**: `lucide-react`
- **State & i18n**: `PlatformContext.jsx` (English `en` / Tamil `ta` persisted in `localStorage`, Light/Dark theme, live `siteConfig` from backend)
- **Existing Sections & Components**:
  - `HomeSection.jsx` — Hero, Owner M. Jayavel & Co-Owner J. Sudha, 3D backdrop switcher
  - `AboutSection.jsx` — Story, Mission, Vision, Business Divisions
  - `DecorationsSection.jsx` — 360° Showcase, 10 Decoration Services, 32 uploaded JSD models (`₹15,000`–`₹35,000`), `Book3DModels.jsx` (3D Book Page Turning) & Grid View, `LightboxModal.jsx`
  - `CateringSection.jsx` — 9 Catering Menus (Veg & Non-Veg + Additional Food Items + Snacks Staff Salary estimator)
  - `PackagesSection.jsx` — 4 Wedding/Catering/Combined Packages
  - `HowItWorksSection.jsx` — 8-Step Booking & Execution Workflow
  - `ReviewsSection.jsx` — Verified Client Reviews (30/45-day retention)
  - `BookingSection.jsx` — Multi-step Booking Form + Catering Staff Salary summary + Backend API + WhatsApp
  - `ContactSection.jsx` — Dharmapuri location, phone, emails, Instagram, WhatsApp form, Footer
  - `AdminPage.jsx` + `AdminSiteEditor.jsx` — Protected `/admin` dashboard

## 2. Backend & Storage Architecture
- **Framework**: Express.js (`backend/app.js`, `backend/server.js`, `backend/api/index.js` for Vercel serverless)
- **Storage**: `backend/services/datastore.js` (Firebase Firestore when configured, `/tmp/jayavel-store.json` on Vercel, `backend/data/store.json` locally)
- **API Endpoints** (`backend/routes/api.js`):
  - `GET /api/health`
  - `GET /api/site-config`, `PUT /api/admin/site-config`
  - `POST /api/bookings`, `GET /api/admin/bookings`, `PATCH /api/admin/bookings/:id`
  - `GET /api/reviews`, `POST /api/reviews`, `DELETE /api/admin/reviews/:id`
  - `GET /api/admin/blocked-dates`, `POST /api/admin/blocked-dates`
  - `POST /api/admin/login` (server-side HMAC session token)
  - `POST /api/admin/upload` (media upload)

## 3. Deployment
- **Frontend**: `https://jayavel-events-caters-dpi.vercel.app` (proxying `/api/*` via `frontend/vercel.json`)
- **Backend**: `https://backend-omega-two-78.vercel.app`
