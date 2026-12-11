# Sharath Kumar Samala — Developer Portfolio & Full Admin CMS

A production-ready personal engineering portfolio and private Content Management System (CMS) built with **React + Vite + Tailwind CSS v4** on the frontend and **Python + FastAPI + SQLAlchemy + Alembic** on the backend.

## Architecture Overview

- **Public Portfolio (`/`)**: Dynamically fetches all content (Profile, Hero, About, Experience, Skills, Featured Projects, Education, Certifications, Social Links, SEO Settings) from `GET /api/portfolio`. Content updates made in `/admin` appear on the public site immediately without modifying React source code or redeploying.
- **Private Admin CMS (`/admin`)**: Protected by JWT authentication (`POST /api/auth/login`, `GET /api/auth/me`) with `bcrypt` password hashing, login rate limiting, and backend authorization on every `/api/admin/*` route.
- **Database**: Uses SQLite (`portfolio.db`) for local development and supports **PostgreSQL** (`psycopg`) in production via `DATABASE_URL` and Alembic migrations.
- **Media & Resume Storage**: Uploaded images and PDF resumes are validated for extension, MIME type, and file size, stored on disk under `backend/uploads/`, and referenced by URL in the database.

---

## Technology Stack

### Frontend
- React 19, Vite, JavaScript
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Motion for React (`motion/react`)
- Lucide React icons
- React Router (`react-router-dom`)

### Backend
- Python 3.13, FastAPI, Uvicorn
- SQLAlchemy 2.0, Alembic migrations
- Pydantic v2 & `pydantic-settings`
- `PyJWT`, `bcrypt`, `python-multipart`
- PostgreSQL driver (`psycopg[binary]`) / SQLite for local dev

---

## Prerequisites

- **Node.js** 18+ (tested with v24.11.0)
- **Python** 3.11+ (tested with 3.13.3)
- **PostgreSQL** (for production deployment)

---

## Local Development Setup

### 1. Backend Setup

```bash
cd backend
python -m venv .venv
```

Activate the virtual environment:
- **Windows PowerShell**: `.\.venv\Scripts\Activate.ps1`
- **macOS / Linux**: `source .venv/bin/activate`

Install dependencies:
```bash
pip install -r requirements.txt
```

Configure environment variables:
```bash
cp .env.example .env
```
Edit `backend/.env` and set a strong `SECRET_KEY`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`.

Run database migrations:
```bash
alembic upgrade head
```

Start the FastAPI server:
```bash
uvicorn app.main:app --reload --port 8000
```
- API Docs (OpenAPI): `http://localhost:8000/docs`
- Health Check: `http://localhost:8000/api/health`

On first startup, the backend automatically seeds the initial portfolio data (profile, Cisco experience, skills, FarmerVerify AI, Shipment Delay Prediction System, CLIQ, and editable placeholders for education/certifications) and creates the initial admin user from `ADMIN_EMAIL` and `ADMIN_PASSWORD` if no admin user exists.

### 2. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
- Public Portfolio: `http://localhost:5173/`
- Admin CMS: `http://localhost:5173/admin`

---

## Running Tests & Production Build

### Backend Tests
```bash
cd backend
.\.venv\Scripts\python.exe -m pytest -v
```

### Frontend Production Build
```bash
cd frontend
npm run build
```
The production bundle is generated in `frontend/dist/`.

---

## Using the Admin Dashboard (`/admin`)

1. Navigate to `/admin` and sign in using the `ADMIN_EMAIL` and `ADMIN_PASSWORD` configured in `backend/.env`.
2. **Overview**: View live counts of total/published/draft projects, skills, experience, education, certifications, media assets, and recent updates.
3. **Profile & Resume**:
   - Edit your name, headline, hero copy, about description, location, email, and availability status.
   - Upload or replace your Resume PDF (`Upload / Replace PDF`) and preview it.
   - Manage social links (GitHub, LinkedIn, Email, etc.).
4. **Projects**:
   - Create, edit, delete, publish/unpublish, feature/unfeature, and reorder projects.
   - Upload project thumbnails and screenshots, attach technology badges, and choose technical visualizations (`ocr`, `random_forest`, `rag`).
5. **Experience, Skills, Education, Certifications**: Full CRUD management with display ordering.
6. **Media Library**: Upload images (PNG, JPG, WEBP, GIF, SVG up to 5MB) and PDFs (up to 10MB), copy asset paths, or delete unused files.
7. **Site Settings**: Edit brand name, navigation labels, contact headings, footer text, copyright name, and SEO/Open Graph metadata.

---

## Deployment Guide

### 1. GitHub
Ensure `.env`, `backend/.venv`, `backend/*.db`, `backend/uploads/*`, and `frontend/node_modules` are ignored (already configured in `.gitignore`), then push your repository to GitHub.

### 2. Managed PostgreSQL (Neon / Supabase / Render / Railway)
1. Provision a PostgreSQL database.
2. Copy the connection string and format it for SQLAlchemy + psycopg3:
   `postgresql+psycopg://USER:PASSWORD@HOST:5432/DB_NAME`
3. Set `DATABASE_URL` in your backend hosting environment.
4. Run migrations against production:
   ```bash
   alembic upgrade head
   ```
5. Enable automated daily backups in your managed PostgreSQL provider.

### 3. Backend Deployment (Render / Railway / Fly.io)
- **Root Directory**: `backend`
- **Build Command**: `pip install -r requirements.txt`
- **Start Command**: `alembic upgrade head && uvicorn app.main:app --host 0.0.0.0 --port $PORT`
- **Required Environment Variables**:
  - `ENVIRONMENT=production`
  - `DEBUG=false`
  - `SECRET_KEY=<strong-random-64-char-string>`
  - `ADMIN_EMAIL=<your-admin-email>`
  - `ADMIN_PASSWORD=<strong-admin-password>`
  - `DATABASE_URL=<postgresql+psycopg://...>`
  - `CORS_ORIGINS=https://your-vercel-domain.vercel.app`
  - `PUBLIC_BASE_URL=https://your-backend-domain.onrender.com`

> **Note on File Uploads in Production**: Ephemeral container filesystems (e.g., free-tier Render/Railway) reset on redeploy. For persistent production media/resume storage, mount a persistent disk at `backend/uploads` or extend `admin_media.py` to upload to S3 / Cloudflare R2.

### 4. Frontend Deployment (Vercel)
- **Root Directory**: `frontend`
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Environment Variables**:
  - `VITE_API_BASE_URL=https://your-backend-domain.onrender.com`
- `frontend/vercel.json` is already included to handle SPA client-side routing for `/admin`.
