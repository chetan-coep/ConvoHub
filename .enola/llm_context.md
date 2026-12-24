# Architecture Snapshot

## Repository Map

| Module                  | Language   | Symbols | Exported |
| ----------------------- | ---------- | ------- | -------- |
| `client/public`         | typescript | 1       | 0        |
| `client/src`            | typescript | 5       | 2        |
| `client/src/components` | typescript | 54      | 10       |
| `client/src/config`     | typescript | 3       | 1        |
| `client/src/context`    | typescript | 5       | 2        |
| `client/src/hooks`      | typescript | 8       | 6        |
| `client/src/pages`      | typescript | 118     | 3        |
| `client/src/utils`      | typescript | 57      | 19       |
| `server`                | typescript | 3       | 1        |
| `server/src`            | typescript | 20      | 0        |
| `server/src/config`     | typescript | 13      | 0        |
| `server/src/controller` | typescript | 154     | 129      |
| `server/src/middleware` | typescript | 4       | 2        |
| `server/src/routes`     | typescript | 21      | 0        |
| `server/src/services`   | typescript | 32      | 13       |
| `server/src/socket`     | typescript | 17      | 0        |

## Extraction Quality

- Files parsed: **83** / 194 seen (0 file(s) + 0 directory tree(s) skipped by ignore globs)
- Parse errors: 0

## Architecture Pattern

_No specific architecture pattern detected._

## Entry Points

144 handlers, 15 shown:

- **handler**: `server/src/controller.addChatMember` (server/src/controller/chat.controller.js)
- **handler**: `server/src/controller.addMessageAttachment` (server/src/controller/message.controller.backup.js)
- **handler**: `server/src/controller.archiveChat` (server/src/controller/chatVisibility.controller.js)
- **handler**: `server/src/controller.batchArchiveChats` (server/src/controller/chatVisibility.controller.js)
- **handler**: `server/src/controller.batchDeleteChats` (server/src/controller/chatVisibility.controller.js)
- **handler**: `server/src/controller.batchMarkReadChats` (server/src/controller/chatVisibility.controller.js)
- **handler**: `server/src/controller.batchPinChats` (server/src/controller/chatVisibility.controller.js)
- **handler**: `server/src/controller.batchUnarchiveChats` (server/src/controller/chatVisibility.controller.js)
- **handler**: `server/src/controller.batchUnpinChats` (server/src/controller/chatVisibility.controller.js)
- **handler**: `server/src/controller.blockUser` (server/src/controller/user.controller.backup.js)
- **handler**: `server/src/controller.blockUser` (server/src/controller/user.controller.js)
- **handler**: `server/src/controller.bulkDeleteMessages` (server/src/controller/message.controller.backup.js)
- **handler**: `server/src/controller.cancelRegistration` (server/src/controller/auth.controller.js)
- **handler**: `server/src/controller.checkEmailAvailability` (server/src/controller/user.controller.backup.js)
- **handler**: `server/src/controller.checkEmailAvailability` (server/src/controller/user.controller.js)
- … and 129 more (query_facts(kind="route") for all)
  122 routes, 15 shown:
- **route** DELETE `/api/chat-visibility/:chatId` (server/src/routes/chatVisibility.routes.js)
- **route** DELETE `/api/chat-visibility/{}` (client/src/pages/ChatHome.js)
- **route** DELETE `/api/chats/{}/members/{}` (client/src/components/ChatInfoModal.js)
- **route** DELETE `/api/chats/{}/members/{}` (client/src/components/ChatInfoModal.js)
- **route** DELETE `/api/chats/{}/members/{}` (client/src/pages/ChatWindow.js)
- **route** DELETE `/api/messages/:id/all` (server/src/routes/message.routes.js)
- **route** DELETE `/api/messages/:id` (server/src/routes/message.routes.js)
- **route** DELETE `/api/messages/{}` (client/src/pages/ChatWindow.js)
- **route** DELETE `/api/notifications/:notification_id` (server/src/routes/notification.routes.js)
- **route** DELETE `/api/users/:id/unblock/:blockedUserId` (server/src/routes/user.routes.js)
- **route** GET `/api/auth/me` (server/src/routes/auth.routes.js)
- **route** GET `/api/chat-visibility/active/:userId` (server/src/routes/chatVisibility.routes.js)
- **route** GET `/api/chat-visibility/active/{}` (client/src/pages/ChatHome.js)
- **route** GET `/api/chat-visibility/archived/:userId` (server/src/routes/chatVisibility.routes.js)
- **route** GET `/api/chat-visibility/status/:chatId` (server/src/routes/chatVisibility.routes.js)
- … and 107 more (query_facts(kind="route") for all)

## Routes

122 routes, grouped by path prefix. query_facts(kind="route") for all of them.

| Prefix     | Routes | Methods                | Example                         |
| ---------- | ------ | ---------------------- | ------------------------------- |
| `/api`     | 108    | DELETE, GET, POST, PUT | `/api/auth/cancel-registration` |
| `/uploads` | 13     | GET, POST              | `/uploads/:filename`            |
| `/health`  | 1      | GET                    | `/health`                       |

## Dependency Rules

- `client/src` -> `client/src/hooks`
- `client/src` -> `client/src/utils`

## Critical Modules

| Module             | Fan-In | Fan-Out | Criticality |
| ------------------ | ------ | ------- | ----------- |
| `client/src`       | 0      | 4       | low         |
| `client/src/hooks` | 2      | 0       | low         |
| `client/src/utils` | 2      | 0       | low         |

## Risk Zones

- **Cyclic dependency detected (2 modules)** (confidence: 100%): The following modules form a dependency cycle: client/src -> client/src/pages -> client/src. This can cause initialization issues, make refactoring harder, and indicates tight coupling.
- **Cyclic dependency detected (2 modules)** (confidence: 100%): The following modules form a dependency cycle: server/src/controller -> server/src/socket -> server/src/controller. This can cause initialization issues, make refactoring harder, and indicates tight coupling.

---

_Generated at 2026-09-19T04:58:32Z in 1.2423408s. 1067 facts, 78 insights._
