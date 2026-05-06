# FixFlow - Smart City Grievance Management Platform

FixFlow is a production-ready smart city governance platform combining IoT-based issue monitoring with a citizen grievance reporting system.

## 🌟 Features

- **IoT Monitoring Dashboard:** Real-time sensor data visualization (Waste, Water, Air).
- **Citizen Grievance Reporting:** Geo-tagged complaint submissions with AI categorization.
- **Municipal Authority Dashboard:** Assign and manage complaints with real-time statistics.
- **Secure Authentication:** Role-based access control (Citizen, Officer, Admin) with JWT.
- **Modern UI:** Glassmorphism, animations, and a responsive dark-mode layout.

## 🏗️ Tech Stack

- **Frontend:** Next.js 15, React, TypeScript, Tailwind CSS, Framer Motion, Recharts, Lucide React.
- **Backend:** Node.js, Express.js, Socket.io, Prisma ORM.
- **Database:** PostgreSQL.
- **Deployment:** Docker.

## 🚀 Getting Started

### 1. Database Setup

Start the PostgreSQL database using Docker Compose:

```bash
docker-compose up -d
```

### 2. Backend Setup

```bash
cd backend
npm install
npx prisma db push
# or start it via ts-node directly
npx ts-node src/index.ts
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## 🗺️ Project Structure

- `/frontend` - Next.js 15 application.
  - `/src/app` - App router pages (Landing, Dashboard).
  - `/src/app/globals.css` - Tailwind and custom CSS.
- `/backend` - Express.js REST API.
  - `/prisma/schema.prisma` - Database models.
  - `/src/routes` - API controllers (Auth, Complaints, Sensors).
- `docker-compose.yml` - Infrastructure config.

## 🔐 API Routes

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/complaints` - Fetch all complaints
- `POST /api/complaints` - Create a complaint
- `PATCH /api/complaints/:id/status` - Update complaint status
- `GET /api/sensors` - Fetch sensor telemetry
- `POST /api/sensors/data` - Push new IoT data

## 🚢 Deployment

1. **Frontend (Vercel):** Connect your GitHub repository to Vercel and import the `frontend` folder.
2. **Backend (Render/Railway):** Deploy the `backend` directory. Set `DATABASE_URL`, `JWT_SECRET`, and `PORT` environment variables.
3. **Database:** Provision a managed PostgreSQL instance (e.g., Supabase, Neon) and update the connection string.
