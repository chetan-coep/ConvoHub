# ConvoHub — Backend Server

The backend service for ConvoHub, a full-stack real-time messaging application. Built with **Node.js**, **Express**, **Socket.IO**, and **Prisma ORM** with **PostgreSQL**.

---

## Tech Stack

- **Runtime**: Node.js (v18+)
- **Framework**: Express.js
- **Real-Time Engine**: Socket.IO v4 (WebSocket & Polling transports)
- **Database & ORM**: PostgreSQL & Prisma ORM v6
- **Authentication**: JSON Web Tokens (Access + Refresh Token flow) & bcrypt password hashing
- **File Uploads**: Multer with disk storage & MIME security filtering (100MB buffer limit)
- **Email / SMS OTP**: Nodemailer (SMTP) & Twilio SDK
- **Push Notifications**: Web-Push (VAPID protocol)
- **Process Management**: PM2 (configured via `ecosystem.config.js`)

---

## Directory Layout

```
server/
├── prisma/
│   ├── schema.prisma           # Prisma data models & MySQL connection config
│   ├── migrations/             # Timestamped SQL migration logs
│   └── seed.js                 # Database seed script for test accounts
├── src/
│   ├── config/
│   │   ├── database.js         # MySQL2 connection pool & connection health check
│   │   └── upload.js           # Multer configuration & allowed MIME filters
│   ├── controller/
│   │   ├── auth.controller.js  # Registration, login, OTP verification, password reset
│   │   ├── chat.controller.js  # Group/private chat creation, member management, search
│   │   ├── message.controller.js # Message creation, history, attachments, deletion
│   │   ├── notification.controller.js # Web push subscription & notifications
│   │   ├── upload.controller.js  # Profile pictures, group banners, file uploads
│   │   ├── user.controller.js  # User profiles, blocking/unblocking, public search
│   │   └── chatVisibility.controller.js # Hide, archive, unhide chats
│   ├── middleware/
│   │   └── auth.middleware.js  # JWT Bearer token verification & optional auth
│   ├── routes/                 # Express route definitions
│   ├── services/
│   │   ├── jwt.service.js      # Access/refresh token generation & validation
│   │   ├── notification.service.js # Push notification dispatch
│   │   └── otp.service.js      # OTP generation, storage, email & SMS delivery
│   ├── socket/
│   │   └── socketHandler.js    # Socket.IO connection handling & real-time events
│   └── server.js               # Entry point, Express setup, CORS, static routes
├── uploads/                    # File storage directory (auto-created on start)
├── .env.example                # Template for environment variables
├── ecosystem.config.js         # PM2 configuration for production
├── nginx.conf                  # Nginx reverse proxy configuration
└── package.json                # Project dependencies and npm scripts
```

---

## Prerequisites

1. **Node.js**: v18.0.0 or higher
2. **npm**: v9.0.0 or higher
3. **MySQL**: v8.0 or higher running on local port 3306 or accessible via network

---

## Installation & Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment Variables**:
   Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   Update `.env` with your MySQL database credentials and desired settings:
   ```ini
   PORT=3001
   NODE_ENV=development
   DATABASE_URL="mysql://root:your_password@localhost:3306/convohub"
   JWT_SECRET="your_secure_jwt_access_secret"
   JWT_REFRESH_SECRET="your_secure_jwt_refresh_secret"
   JWT_EXPIRES_IN=15m
   JWT_REFRESH_EXPIRES_IN=7d
   ```

3. **Database Migration & Generation**:
   Sync schema to your MySQL database and generate Prisma Client:
   ```bash
   npx prisma db push
   npx prisma generate
   ```

4. **Seed Demo Data** *(Optional)*:
   Populate test users (`alice`, `bob`, `charlie` with password `password123`):
   ```bash
   npm run db:seed
   ```

5. **Start the Server**:
   ```bash
   # Development (with nodemon hot-reload):
   npm run dev

   # Production:
   npm start
   ```
   The server will start listening at `http://localhost:3001`.

---

## Available NPM Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts server with `nodemon` for auto-reloading during development |
| `npm start` | Starts server using standard `node src/server.js` |
| `npm run start:prod` | Starts server in production mode (`NODE_ENV=production`) |
| `npm run db:generate` | Generates the `@prisma/client` library based on schema |
| `npm run db:push` | Pushes the Prisma schema state directly to the database |
| `npm run db:seed` | Runs `prisma/seed.js` to create demo users |
| `npm run db:studio` | Launches Prisma Studio GUI for exploring database records |

---

## Environment Variables Details

| Variable | Required | Description |
| :--- | :---: | :--- |
| `PORT` | No | Port to bind server (defaults to `3001`) |
| `NODE_ENV` | No | `development` or `production` (default: `development`) |
| `DATABASE_URL` | Yes | MySQL connection URI (`mysql://user:pass@host:port/database`) |
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | No | Fallback DB connection settings if `DATABASE_URL` is omitted |
| `JWT_SECRET` | Yes | Secret key used to sign Access Tokens |
| `JWT_REFRESH_SECRET` | Yes | Secret key used to sign Refresh Tokens |
| `JWT_EXPIRES_IN` | No | Expiration for access tokens (default: `15m`) |
| `JWT_REFRESH_EXPIRES_IN` | No | Expiration for refresh tokens (default: `7d`) |
| `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASSWORD` | No | SMTP credentials for email verification OTPs |
| `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_PHONE_NUMBER` | No | Twilio credentials for SMS OTP delivery |
| `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY` | No | VAPID keypair for Web Push browser notifications |

> **Development Mode Behavior**:
> When `NODE_ENV !== 'production'`, OTP codes are returned directly in the JSON response (`devOTP`) and logged to the server terminal, allowing full testing of OTP registration and login without external SMS/SMTP providers.

---

## REST API Overview

### Authentication (`/api/auth`)
- `POST /register`: Registers new user and issues an OTP.
- `POST /verify-registration-otp`: Verifies OTP and activates the account.
- `POST /login`: Validates user credentials and issues tokens (or requests OTP).
- `POST /verify-otp`: Validates 2FA / Login OTP.
- `POST /refresh-token`: Generates new access token using valid refresh token.
- `POST /logout`: Revokes refresh token in database (Protected).
- `GET /me`: Returns profile of the authenticated user (Protected).

### Chats (`/api/chats`) *(Protected)*
- `GET /`: Lists all active chats for user.
- `POST /`: Creates a private or group chat (supports multipart group image).
- `GET /:id`: Retrieves chat details and members.
- `GET /search`: Searches chats by participant name or group title.
- `POST /:chatId/members`: Adds member to group chat.
- `DELETE /:chatId/members/:userId`: Removes member from group chat.
- `POST /:chatId/exit`: Current user leaves group chat.

### Messages (`/api/messages`) *(Protected)*
- `POST /`: Sends a text message.
- `POST /upload`: Uploads a file attachment and creates an attachment message.
- `GET /chat/:chatId`: Fetches message history with pagination.
- `DELETE /:id`: Deletes message for current user.
- `DELETE /:id/all`: Deletes message for all chat participants (sender only).

### Users (`/api/users`)
- `GET /public/search`: Publicly searches users by username or full name.
- `GET /:id`: Retrieves user profile (Protected).
- `PUT /:id`: Updates user profile information (Protected).
- `PUT /:id/profile-pic`: Updates user profile picture (Protected).
- `POST /:id/block`: Blocks specified user (Protected).
- `DELETE /:id/unblock/:blockedUserId`: Unblocks specified user (Protected).

---

## Real-Time Socket Events

Socket.IO is configured with a 100MB buffer limit to handle large attachment streams.

- `join_chat`: Subscribes socket to room `chat_${chatId}`.
- `leave_chat`: Unsubscribes socket from room.
- `send_message`: Sends text message; stores to DB and broadcasts `new_message` to room members.
- `send_file_message`: Processes complete file buffer; writes to `/uploads` and creates message record.
- `send_file_message_chunk`: Receives chunked file uploads (20MB chunks) for large files and reassembles them.
- `typing_start` / `typing_stop`: Broadcasts typing indicators to other members.
- `update_message_status`: Updates message status to `delivered` or `read` and broadcasts `message_status_update`.
- `delete_message_for_all`: Emits message deletion to all members.
- `user_online` / `user_offline`: Automatically updates user status and last-seen timestamp on connect/disconnect.

---

## Production Deployment (PM2 & Nginx)

1. **Install PM2 globally**:
   ```bash
   npm install -g pm2
   ```
2. **Start with Ecosystem**:
   ```bash
   pm2 start ecosystem.config.js --env production
   ```
3. **Configure Nginx**:
   Use `nginx.conf` as a template for reverse proxying port `3001` with WebSocket upgrade headers (`Upgrade $http_upgrade`, `Connection "upgrade"`).
