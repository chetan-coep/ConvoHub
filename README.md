# ConvoHub — Full-Stack Real-Time Messaging Platform

ConvoHub is a modern, full-stack real-time messaging and chat application built with **React**, **Node.js**, **Express**, **Socket.IO**, **Prisma ORM**, and **PostgreSQL**. It delivers instant messaging, group conversations, media/file sharing with chunked transfers, presence tracking, dual-token JWT authentication, and browser push notifications.

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                 React Client (Port 3000)                    │
│   HashRouter • ThemeContext • SocketService • ApiClient     │
└──────────────┬───────────────────────────────▲──────────────┘
               │ HTTP REST Requests            │ WebSocket Events
               │ (JSON, Auth, Multipart)      │ (Real-Time Bidirectional)
┌──────────────▼───────────────────────────────┴──────────────┐
│             Node.js / Express Server (Port 3001)            │
│   JWT Auth Middleware • Multer Upload • Socket.IO Engine    │
└──────────────────────────────┬──────────────────────────────┘
                               │ Prisma ORM Client
┌──────────────────────────────▼──────────────────────────────┐
│                  PostgreSQL Database (Port 5432)            │
│   Users • Messages • Chats • Members • Attachments • OTPs   │
└─────────────────────────────────────────────────────────────┘
```

---

## Repository Structure

```
full stack messagin web project/
├── client/                     # React 19 Single-Page Application (CRA)
│   ├── public/                 # Static assets, icons, manifest, service-worker.js
│   ├── src/
│   │   ├── components/         # Reusable UI components (Modals, Toasts, Avatars, etc.)
│   │   ├── config/             # Client API and socket endpoints configuration
│   │   ├── context/            # React Context (ThemeContext for Dark/Light mode)
│   │   ├── hooks/              # Custom hooks (useFileUpload, useNotifications, etc.)
│   │   ├── pages/              # Views (ChatHome, ChatWindow, Login, Register, Profile, etc.)
│   │   ├── styles/             # Global CSS and theme tokens
│   │   └── utils/              # Socket service, API client with auto-refresh, helpers
│   ├── package.json            # Client scripts & dependencies
│   ├── .env.example            # Client environment variables template
│   └── README.md               # Frontend documentation
│
├── server/                     # Node.js + Express backend & Socket.IO server
│   ├── prisma/
│   │   ├── schema.prisma       # Prisma data models & MySQL datasource
│   │   ├── migrations/         # Database migration history
│   │   └── seed.js             # Database seeding script for demo users
│   ├── src/
│   │   ├── config/             # Database connection pool & Multer storage config
│   │   ├── controller/         # Request controllers (Auth, Chat, Message, User, Upload, etc.)
│   │   ├── middleware/         # JWT verification & authentication middleware
│   │   ├── routes/             # Express API routing definitions
│   │   ├── services/           # Business logic (JWT, Nodemailer/Twilio OTP, Web Push)
│   │   ├── socket/             # Socket.IO connection handlers & live event processors
│   │   └── server.js           # Express app & HTTP/Socket server entry point
│   ├── uploads/                # Local storage directory for media & attachments
│   ├── ecosystem.config.js     # PM2 production process configuration
│   ├── nginx.conf              # Sample Nginx reverse proxy configuration
│   ├── package.json            # Server scripts & dependencies
│   ├── .env.example            # Server environment variables template
│   └── README.md               # Backend documentation
│
├── ConvoHub-Chat-Messaging-Application.pptx  # Project presentation deck
├── Documentation.pdf                          # Project specification & documentation
└── README.md                                  # Monorepo root guide (this file)
```

---

## Features

- **Real-Time Communication**:
  - Instant 1-on-1 private messaging and multi-user group chats.
  - Live message status tracking (`sent` ➔ `delivered` ➔ `read`).
  - Real-time typing indicators (`typing_start` / `typing_stop`).
  - Online/offline presence tracking with last-seen timestamps.
  - Delete message for yourself or delete for everyone (`delete_message_for_all`).
- **File & Media Sharing**:
  - Direct multipart upload through REST API.
  - High-performance WebSocket chunked file transfers (supports large files up to 100MB).
  - Preview support for images, videos, audio clips, and PDFs.
- **Authentication & Security**:
  - Secure bcrypt password hashing (10 salt rounds).
  - Dual-token JWT system: short-lived Access Token (15 min) + long-lived Refresh Token (7 days).
  - Silent token refresh mechanism in frontend `apiClient` interceptor.
  - Email & SMS OTP verification (with automatic `devOTP` logging in development mode).
- **Personalization & Settings**:
  - Dark Mode and Light Mode with customizable accent color palettes.
  - User profiles with avatars and custom status messages.
  - User blocking and unblocking.
  - Chat archiving and soft deletion (auto-unhides upon receiving a new message).
- **Notifications**:
  - Browser Web Push Notifications via Service Worker and VAPID keys.
  - In-app toast notification system.

---

## Prerequisites

Before running the project locally, ensure you have:

- **Node.js**: v18.0.0 or higher (v20+ recommended)
- **npm**: v9.0.0 or higher
- **MySQL Server**: v8.0 or higher running locally (or accessible remotely)

---

## Quick Start Guide

### 1. Database Setup

1. Start your local MySQL server.
2. Create a database for the project:
   ```sql
   CREATE DATABASE convohub CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

### 2. Backend Setup (`/server`)

1. Navigate to the server folder:
   ```bash
   cd server
   ```
2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```
3. Configure environment variables:
   Copy `.env.example` to `.env` (or update existing `.env`):
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your MySQL database credentials:
   ```ini
   PORT=3001
   NODE_ENV=development
   DATABASE_URL="mysql://root:your_mysql_password@localhost:3306/convohub"
   JWT_SECRET="convohub_super_secret_jwt_access_key"
   JWT_REFRESH_SECRET="convohub_super_secret_jwt_refresh_key"
   ```
4. Push the schema to your MySQL database and generate the Prisma client:
   ```bash
   npx prisma db push
   npx prisma generate
   ```
5. *(Optional)* Seed the database with demo users (`alice`, `bob`, `charlie` — password: `password123`):
   ```bash
   npm run db:seed
   ```
6. Start the backend development server:
   ```bash
   npm run dev
   # or
   npm start
   ```
   The backend server will run at: **`http://localhost:3001`**

---

### 3. Frontend Setup (`/client`)

1. Open a new terminal and navigate to the client folder:
   ```bash
   cd client
   ```
2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```
3. Configure environment variables:
   Copy `.env.example` to `.env` (or verify `.env`):
   ```bash
   cp .env.example .env
   ```
   Ensure it points to your server:
   ```ini
   REACT_APP_API_URL=http://localhost:3001
   REACT_APP_SOCKET_URL=http://localhost:3001
   ```
4. Start the frontend application:
   ```bash
   npm start
   ```
   The React application will open at: **`http://localhost:3000`**

---

## Environment Variables Reference

### Backend (`server/.env`)

| Variable | Description | Default / Example |
| :--- | :--- | :--- |
| `PORT` | HTTP & Socket server port | `3001` |
| `NODE_ENV` | Environment mode (`development` / `production`) | `development` |
| `DATABASE_URL` | MySQL connection string for Prisma | `mysql://root:pass@localhost:3306/convohub` |
| `DB_HOST` | Fallback MySQL host | `localhost` |
| `DB_PORT` | Fallback MySQL port | `3306` |
| `DB_USER` | Fallback MySQL username | `root` |
| `DB_PASSWORD` | Fallback MySQL password | `root` |
| `DB_NAME` | Fallback MySQL database name | `convohub` |
| `JWT_SECRET` | Secret key for signing Access Tokens | Random secret string |
| `JWT_REFRESH_SECRET` | Secret key for signing Refresh Tokens | Random secret string |
| `JWT_EXPIRES_IN` | Access Token lifetime | `15m` |
| `JWT_REFRESH_EXPIRES_IN` | Refresh Token lifetime | `7d` |
| `EMAIL_HOST` | *(Optional)* SMTP host for email OTP | `smtp.gmail.com` |
| `EMAIL_PORT` | *(Optional)* SMTP port | `587` |
| `EMAIL_USER` | *(Optional)* SMTP account email | `example@gmail.com` |
| `EMAIL_PASSWORD` | *(Optional)* SMTP application password | `app_password` |
| `TWILIO_ACCOUNT_SID` | *(Optional)* Twilio SID for SMS OTP | Twilio Account SID |
| `TWILIO_AUTH_TOKEN` | *(Optional)* Twilio Auth Token | Twilio Auth Token |
| `TWILIO_PHONE_NUMBER` | *(Optional)* Twilio phone number | Twilio sender phone |
| `VAPID_PUBLIC_KEY` | *(Optional)* Web Push public key | Generated VAPID key |
| `VAPID_PRIVATE_KEY` | *(Optional)* Web Push private key | Generated VAPID key |

> **Development Tip**: When running in `development` mode (`NODE_ENV=development`), OTPs for registration and login are automatically logged in the backend terminal and returned in the API response under `devOTP`. You do not need third-party email or SMS services to test full auth flows locally!

### Frontend (`client/.env`)

| Variable | Description | Default |
| :--- | :--- | :--- |
| `REACT_APP_API_URL` | Base URL of the backend REST API | `http://localhost:3001` |
| `REACT_APP_SOCKET_URL` | Base URL of the Socket.IO server | `http://localhost:3001` |

---

## API & Socket Overview

### REST Endpoints Summary

- **Auth** (`/api/auth`)
  - `POST /login` — Login with username/password (issues tokens or triggers OTP)
  - `POST /register` — Register new user account
  - `POST /verify-otp` — Verify login OTP
  - `POST /verify-registration-otp` — Verify registration OTP
  - `POST /refresh-token` — Refresh expired access token using refresh token
  - `POST /request-password-reset` — Request password reset OTP
  - `POST /reset-password` — Complete password reset
  - `POST /logout` — Invalidate refresh token and logout
  - `GET /me` — Get authenticated user details
- **Chats** (`/api/chats`)
  - `GET /` — List user's active chats
  - `POST /` — Create private or group chat (supports group avatar upload)
  - `GET /:id` — Get chat details and member list
  - `GET /search` — Search chats by member name or group name
  - `POST /:chatId/members` — Add members to group
  - `DELETE /:chatId/members/:userId` — Remove member from group
  - `POST /:chatId/exit` — Exit group chat
- **Messages** (`/api/messages`)
  - `POST /` — Create text message
  - `POST /upload` — Upload file attachment and create message
  - `GET /chat/:chatId` — Fetch message history for a chat
  - `DELETE /:id` — Soft-delete message for current user
  - `DELETE /:id/all` — Delete message for everyone (sender only)
- **Users** (`/api/users`)
  - `GET /:id` — Get profile by user ID
  - `PUT /:id` — Update profile info
  - `PUT /:id/profile-pic` — Update user profile picture
  - `POST /:id/block` — Block user
  - `DELETE /:id/unblock/:blockedUserId` — Unblock user
  - `GET /public/search` — Public user search

### Real-Time Socket.IO Events

| Event Name | Direction | Payload | Description |
| :--- | :--- | :--- | :--- |
| `join_chat` | Client ➔ Server | `{ chatId }` | Join room for live chat updates |
| `leave_chat` | Client ➔ Server | `{ chatId }` | Leave active chat room |
| `send_message` | Client ➔ Server | `{ chat_id, message_text, tempId }` | Send new text message |
| `send_file_message` | Client ➔ Server | `{ chat_id, fileBuffer, fileName, fileType, fileSize, tempId }` | Upload file via WebSocket |
| `new_message` | Server ➔ Client | Full message object | Broadcast new message to chat members |
| `typing_start` | Client ➔ Server | `{ chat_id, user_id }` | Notify typing activity |
| `typing_stop` | Client ➔ Server | `{ chat_id, user_id }` | Notify typing ended |
| `update_message_status`| Client ➔ Server | `{ message_id, status }` | Mark message delivered/read |
| `delete_message_for_all`| Client ➔ Server | `{ message_id }` | Trigger delete for everyone |
| `user_online` / `user_offline` | Server ➔ Client | `{ userId, lastSeen }` | Presence updates broadcast |

---

## Production Deployment

- **Server**: Deployable via PM2 with `ecosystem.config.js` and Nginx reverse proxy (`nginx.conf`).
  ```bash
  pm2 start ecosystem.config.js --env production
  ```
- **Client**: Build production bundle with `npm run build` inside `/client` and serve via static hosting (Nginx, Vercel, Netlify, or GitHub Pages).

---

## License

ISC License. Built for full-stack real-time messaging workflows.
