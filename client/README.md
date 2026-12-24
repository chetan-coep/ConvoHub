# ConvoHub — Frontend Client

A responsive real-time chat and messaging single-page application built with **React**, **React Router v7**, **Socket.IO Client**, and **Lucide React**.

---

## Tech Stack

- **Framework**: React 19 (Single-Page Application)
- **Routing**: React Router v7 (`HashRouter`)
- **Real-Time Client**: Socket.IO Client v4
- **Icons**: Lucide React
- **HTTP Client**: Custom Fetch wrapper with transparent token refresh interceptor (`apiClient.js`)
- **Styling**: Vanilla CSS with custom design system and CSS Variables (`theme.css`)
- **State & Theme**: React Context API (`ThemeContext` for light/dark themes and accent colors)
- **Offline & Notifications**: Web Push Notifications via Service Worker (`service-worker.js`)

---

## Directory Structure

```
client/
├── public/
│   ├── icons/                  # Web app icons
│   ├── file-logos/             # File type icons (pdf, doc, zip, etc.)
│   ├── favicon.ico             # App favicon
│   ├── manifest.json           # Progressive Web App manifest
│   ├── index.html              # HTML entry template
│   └── service-worker.js       # Web Push notification listener
├── src/
│   ├── components/             # Reusable UI components
│   │   ├── AttachmentPreview.js # File/media preview & player modal
│   │   ├── BottomTabBar.js     # Mobile navigation bar
│   │   ├── ChatInfoModal.js    # Group info, member list & settings modal
│   │   ├── ContextMenu.js      # Right-click context menus
│   │   ├── CreateGroupModal.js # Group chat creation modal
│   │   ├── MessageBubble.js    # Chat message bubble renderer
│   │   ├── MessageStatusIndicator.js # Sent/delivered/read receipt checkmarks
│   │   ├── NotificationCenter.jsx # Dropdown for in-app notifications
│   │   ├── Toast.js            # In-app alert notifications
│   │   ├── TypingIndicator.js  # Live typing indicator bubbles
│   │   └── UpdateGroupInfoModal.js # Group title & image edit modal
│   ├── config/
│   │   └── api.config.js       # Base API & Socket URL configurations
│   ├── context/
│   │   └── ThemeContext.js     # Light/Dark mode and accent color state
│   ├── hooks/
│   │   ├── useContextMenu.js   # Custom hook for context menus
│   │   ├── useFetchNotifications.js # Hook for fetching and syncing notifications
│   │   ├── useFileUpload.js    # File picker and chunked upload handler
│   │   ├── useNotifications.js # Push notification subscription hook
│   │   ├── useResponsive.js    # Viewport breakpoint detection hook
│   │   └── useToast.js         # Toast notification dispatch hook
│   ├── pages/
│   │   ├── Appearance.js       # Theme and accent color preferences
│   │   ├── BlockedUsers.js     # List of blocked contacts & unblock actions
│   │   ├── ChatHome.js         # Conversation list, search, pinned chats, tabs
│   │   ├── ChatWindow.js       # Active conversation window, input, attachments
│   │   ├── ForgotPassword.js   # Password reset request page
│   │   ├── Login.js            # User login with credentials
│   │   ├── OTPVerification.js  # 6-digit OTP code entry with countdown timer
│   │   ├── Profile.js          # User profile view and edit page
│   │   ├── Register.js         # New user registration page
│   │   ├── ResetPassword.js    # New password entry page
│   │   ├── Settings.js         # Main settings navigation menu
│   │   └── UserProfile.js      # Public contact profile modal/page
│   ├── styles/
│   │   └── theme.css           # CSS variables for themes & accents
│   ├── utils/
│   │   ├── apiClient.js        # Authenticated fetch with automatic token refresh
│   │   ├── dateUtils.js        # Timestamp formatting helpers
│   │   ├── fileIcons.js        # File extension to icon resolver
│   │   ├── notification.utils.js # Push subscription management
│   │   └── socket.js           # Socket.IO client singleton service
│   ├── App.js                  # Routing, route guards & context providers
│   ├── index.js                # React root mount & service worker registration
│   └── setupTests.js           # Jest test setup
├── .env.example                # Environment variables template
└── package.json                # Dependencies and build scripts
```

---

## Prerequisites

- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **Backend API**: A running ConvoHub backend service (default: `http://localhost:3001`)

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
   Ensure the URLs match your running backend:
   ```ini
   REACT_APP_API_URL=http://localhost:3001
   REACT_APP_SOCKET_URL=http://localhost:3001
   ```

3. **Start the Development Server**:
   ```bash
   npm start
   ```
   The client will open automatically at `http://localhost:3000`.

---

## Available NPM Scripts

| Command | Description |
| :--- | :--- |
| `npm start` | Runs the app in development mode with hot-reloading |
| `npm run build` | Compiles the production bundle into the `build/` folder |
| `npm test` | Launches the interactive test runner in watch mode |
| `npm run deploy` | Builds the app and deploys to GitHub Pages via `gh-pages` |

---

## Application Architecture

### 1. Transparent Authentication & Auto-Refresh (`apiClient.js`)
When making requests to protected routes:
- The `apiClient` adds `Authorization: Bearer <accessToken>`.
- If the server responds with `401 Unauthorized`, the client intercepts the error, calls `/api/auth/refresh-token` with the stored `refreshToken`, saves the new token, and automatically retries the initial request without logging the user out.

### 2. Socket.IO Singleton (`socket.js`)
The `SocketService` class maintains a single persistent WebSocket connection:
- Reconnects automatically on network changes.
- Dispatches custom events (`join_chat`, `send_message`, `typing_start`, `typing_stop`).
- Supports chunked uploads for large media files (up to 20MB chunks sent sequentially over WebSocket).

### 3. Theme Engine (`ThemeContext.js` & `theme.css`)
- **Theme Modes**: Dark Mode and Light Mode.
- **Accent Palettes**: Blue, Emerald, Purple, Crimson, Amber.
- Preferences are persisted in `localStorage` and applied instantly across all views using CSS custom variables.

### 4. Application Routes

| Path | Description | Access |
| :--- | :--- | :--- |
| `/login` | User login screen | Public |
| `/register` | Registration screen | Public |
| `/verify-otp` | OTP code verification | Public |
| `/forgot-password` | Request password reset | Public |
| `/reset-password` | Set new password with OTP | Public |
| `/chats` | Main conversation list & sidebar | Protected |
| `/chat/:chatId` | Active chat room & message timeline | Protected |
| `/profile` | User profile view & edit | Protected |
| `/user/:userId` | View public profile of another user | Protected |
| `/settings` | Settings hub | Protected |
| `/appearance` | Theme & accent selection | Protected |
| `/blocked-users` | Blocked users management | Protected |

---

## Production Build

To build the static application for production:
```bash
npm run build
```
The output files will be created in the `build/` folder. You can serve them using any static web server:
```bash
npx serve -s build
```

---

## License

ISC License.