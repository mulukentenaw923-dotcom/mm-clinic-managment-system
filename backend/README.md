# MAU Clinic API

Express, Sequelize, and PostgreSQL API for the clinic frontend. Neon PostgreSQL connections use SSL automatically.

## Setup

1. Install Node.js 20 or later.
2. From `backend`, run `npm install`.
3. Copy `.env.example` to `.env` and set `DATABASE_URL` and a private `JWT_SECRET` of at least 32 characters. Keep `.env` out of source control.
4. For a new development database, keep `DB_SYNC=true` to create missing tables at startup. Production should use reviewed database migrations and `DB_SYNC=false`.
5. To create the first Admin account, configure `ADMIN_NAME`, `ADMIN_EMAIL`, and a unique `ADMIN_PASSWORD` (at least 12 characters) in `.env`, then run `npm run create-admin`. The command will not overwrite an existing account.
6. Start the API with `npm run dev`. The default port is `5001`.

The frontend API base URL defaults to `http://localhost:5001/api`; override it with `VITE_API_BASE_URL` when needed.

## Main endpoints

- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/profile`
- `GET|POST /api/students`, `GET /api/students/:id`
- `GET|POST /api/queues`, `PATCH /api/queues/:id`
- `POST /api/routing`, `GET /api/routing/:visitId`
- `GET|POST /api/lab/requests`, `PATCH /api/lab/requests/:id`
- `GET|POST|PATCH /api/injection-dressing/records`
- `GET|POST /api/dispensary/prescriptions`, `POST /api/dispensary/dispense`
- `GET|POST|PATCH /api/drug-store/stock`, `GET /api/pharmacy/stock`
- `GET /api/records/opd`, `GET|POST /api/referrals`
- `GET /api/reports`, `GET|POST|PATCH /api/users` (Admin only)

All endpoints other than health checks and authentication require a bearer token. Role checks apply to write operations and privileged reports/user management.
