# Kanban Board Application

[![React](https://img.shields.io/badge/React-19.1-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue.svg)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16+-blue.svg)](https://www.postgresql.org/)

A full-stack kanban board application built with React, TypeScript, Node.js, and PostgreSQL. Features workspace management, board organization, JWT-based authentication, and a responsive interface.

## Features

### Authentication System
- User registration and login with JWT tokens
- Secure HTTP-only cookies for refresh tokens
- Protected routes and automatic token refresh
- Password validation with security requirements
- Persistent login sessions

### Workspace Management
- Create and manage multiple workspaces
- Workspace-based access control
- Member management and roles (Owner/Member)
- Workspace switching with persistent selection

### Board Management
- Create boards within workspaces
- Board navigation and organization
- Responsive board grid layout

### Modern UI/UX
- Clean, minimal design with a purple-based design system
- Fully responsive layout (mobile-first)
- Collapsible sidebar with workspace switcher
- Loading states and comprehensive error handling
- Form validation with real-time feedback

### Technical Features
- Full TypeScript for complete type safety
- Hot module replacement for development
- Comprehensive error boundaries
- API client with automatic retry logic and token refresh
- Database migrations with Prisma ORM
- Modular component architecture

## Architecture

### Frontend (React + TypeScript)
```
client/
├── src/
│   ├── components/
│   │   ├── ui/             # Base components (Button, Modal, Loading)
│   │   ├── layout/         # Layout components (Header, Sidebar, Layout)
│   │   ├── auth/           # Authentication components (ProtectedRoute, PublicRoute)
│   │   ├── workspace/      # Workspace management components
│   │   └── board/          # Board-related components
│   ├── contexts/
│   │   ├── AuthContext.tsx        # Authentication state management
│   │   └── WorkspaceContext.tsx   # Workspace state management
│   ├── pages/
│   │   ├── Login.tsx       # Login page
│   │   ├── Register.tsx    # Registration page
│   │   ├── Dashboard.tsx   # Main workspace dashboard
│   │   └── BoardView.tsx   # Individual board view
│   ├── lib/
│   │   └── api.ts          # Axios-based API client with interceptors and types
│   └── types/              # Shared TypeScript type definitions
```

### Backend (Node.js + Express + TypeScript)
```
server/
├── src/
│   ├── controllers/
│   │   ├── authController.ts      # Authentication logic
│   │   ├── workspaceController.ts # Workspace CRUD operations
│   │   └── boardController.ts     # Board management
│   ├── middleware/
│   │   ├── auth.ts         # JWT authentication middleware
│   │   └── validation.ts   # Request validation middleware
│   ├── utils/
│   │   ├── jwt.ts          # JWT token management
│   │   ├── validation.ts   # Validation schemas (express-validator)
│   │   └── errors.ts       # Custom error handling
│   └── index.ts            # Express app setup with Socket.io
├── prisma/
│   ├── schema.prisma       # Database schema definition
│   ├── migrations/         # Database migrations
│   └── seed.ts             # Database seeding script
```

## Quick Start

### Prerequisites
- Node.js 18+ and npm
- PostgreSQL 16+ database server

### 1. Install Dependencies
```bash
# Install all dependencies at once
npm run install:all

# Or install individually
npm install
cd client && npm install && cd ..
cd server && npm install && cd ..
```

### 2. Environment Setup

Create `server/.env`:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/kanbn_db"

JWT_ACCESS_SECRET="your-super-secure-access-secret-minimum-32-chars"
JWT_REFRESH_SECRET="your-super-secure-refresh-secret-minimum-32-chars"

PORT=3001
NODE_ENV=development

CLIENT_URL=http://localhost:5173
```

Create `client/.env` (optional):
```env
VITE_API_URL=http://localhost:3001/api
```

### 3. Database Setup
```bash
cd server

# Generate Prisma client
npx prisma generate

# Push schema to database
npx prisma db push

# Seed with sample data (optional)
npx prisma db seed
```

### 4. Start Development Servers
```bash
# From the root directory, start both client and server
npm run dev
```

This will start:
- **Frontend**: http://localhost:5173 (Vite dev server with HMR)
- **Backend**: http://localhost:3001 (Express server with nodemon)

## Getting Started

### First Time Setup
1. Navigate to http://localhost:5173
2. Click "Create new account" to register
3. Fill out the registration form:
   - Name, email, and a password containing uppercase, lowercase, and a number (minimum 6 characters)
4. You will be automatically logged in on account creation

### Creating a Workspace
1. In the sidebar, click "+ New" next to "Workspaces"
2. Enter a workspace name and optional description
3. Click "Create Workspace"
4. The new workspace will appear in the sidebar and be automatically selected

### Creating Boards
1. Select a workspace from the sidebar
2. Click "+ Add" next to "Boards" in the sidebar
3. Enter a board name and optional description
4. Navigate between boards using the sidebar

## Development

### Available Scripts

**Root level:**
```bash
npm run dev            # Start both client and server concurrently
npm run install:all    # Install all dependencies (root, client, server)
npm run client:dev     # Start only the frontend
npm run server:dev     # Start only the backend
npm run client:build   # Build the frontend for production
npm run server:build   # Build the backend for production
npm run server:migrate # Run database migrations
npm run server:seed    # Seed the database
```

**Client** (`cd client`):
```bash
npm run dev          # Start Vite dev server with HMR
npm run build        # Build for production (outputs to dist/)
npm run preview      # Preview production build locally
npm run lint         # Run ESLint
npm run typecheck    # Run TypeScript type checking
```

**Server** (`cd server`):
```bash
npm run dev          # Start development server with nodemon
npm run build        # Compile TypeScript to JavaScript
npm run start        # Start production server
npm run db:generate  # Generate Prisma client
npm run db:push      # Push schema changes to database
npm run db:migrate   # Run interactive database migration
npm run db:studio    # Open Prisma Studio (database GUI)
npm run db:seed      # Seed database with sample data
npm run db:reset     # Reset database and run migrations
```

### Technology Stack

**Frontend:**
- React 19.1 - UI library with concurrent features
- TypeScript 5.8 - Full type safety
- Vite 7 - Build tool and dev server
- Tailwind CSS 3.4 - Utility-first CSS framework
- React Router 7 - Client-side routing
- React Hook Form 7 - Form handling with validation
- Axios - HTTP client with interceptors
- @dnd-kit - Drag-and-drop library (ready for kanban card management)
- Socket.io client - Real-time communication (prepared)
- React Context API - Global state management

**Backend:**
- Node.js + Express 5 - Web framework
- TypeScript 5.9 - Type-safe server development
- Prisma ORM 6 - Database toolkit and client
- PostgreSQL 16+ - Relational database
- jsonwebtoken - JWT authentication tokens
- bcryptjs - Password hashing
- express-validator - Request validation middleware
- Socket.io 4 - Real-time WebSocket communication (prepared)
- cookie-parser - HTTP cookie parsing

### Database Schema

```prisma
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String
  password  String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  ownedWorkspaces      Workspace[]
  workspaceMemberships WorkspaceMember[]
  assignedCards        Card[]
}

model Workspace {
  id        String   @id @default(cuid())
  name      String
  ownerId   String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  owner   User              @relation(fields: [ownerId], references: [id], onDelete: Cascade)
  members WorkspaceMember[]
  boards  Board[]
}

model WorkspaceMember {
  userId      String
  workspaceId String
  role        WorkspaceRole @default(MEMBER)
  createdAt   DateTime      @default(now())

  user      User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  workspace Workspace @relation(fields: [workspaceId], references: [id], onDelete: Cascade)

  @@id([userId, workspaceId])
}

model Board {
  id          String   @id @default(cuid())
  name        String
  workspaceId String
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  workspace Workspace @relation(fields: [workspaceId], references: [id], onDelete: Cascade)
  columns   Column[]
}

model Column {
  id        String   @id @default(cuid())
  name      String
  boardId   String
  position  Int
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  board Board  @relation(fields: [boardId], references: [id], onDelete: Cascade)
  cards Card[]
}

model Card {
  id          String   @id @default(cuid())
  title       String
  description String?
  columnId    String
  position    Int
  assigneeId  String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  column   Column @relation(fields: [columnId], references: [id], onDelete: Cascade)
  assignee User?  @relation(fields: [assigneeId], references: [id], onDelete: SetNull)
}
```

## Design System

### Color Palette
```css
/* Primary (purple) */
--primary-500: #8b5cf6;
--primary-600: #7c3aed;

/* Neutral */
--gray-50:  #f9fafb;
--gray-100: #f3f4f6;
--gray-500: #6b7280;
--gray-900: #111827;
```

### Components
- Buttons: Primary, outline, and ghost variants with loading states
- Forms: Consistent styling with validation states
- Modals: Accessible with backdrop and focus management
- Cards: Clean design with subtle shadows and hover effects

## Authentication Flow

### Token Strategy
- Access tokens expire after 15 minutes
- Refresh tokens (7-day lifespan) stored as secure HTTP-only cookies
- Automatic token refresh on 401 responses via Axios interceptors

### Security
- Passwords hashed with bcrypt (10 rounds)
- JWT tokens include issuer/audience claims
- HTTP-only cookies prevent XSS token theft
- CORS restricted to configured client origin
- All API routes protected with authentication middleware

## Responsive Design

- Mobile (< 640px): Full-width sidebar overlay, stacked layout
- Tablet (640px - 1024px): Collapsible sidebar
- Desktop (1024px+): Persistent sidebar

Accessibility features include semantic HTML, ARIA labels, keyboard navigation support, focus management in modals, and touch-friendly target sizes (min 44px).

## Deployment

### Frontend (Vercel / Netlify)
```bash
cd client
npm run build
# Deploy the dist/ folder or connect your Git repository
```

Set the environment variable:
```env
VITE_API_URL=https://your-api-domain.com/api
```

### Backend (Railway / Render / Heroku)
```bash
cd server
npm run build
# Start command: node dist/index.js
```

Required environment variables:
```env
DATABASE_URL=postgresql://...
JWT_ACCESS_SECRET=production-secret-minimum-32-chars
JWT_REFRESH_SECRET=production-refresh-secret-minimum-32-chars
NODE_ENV=production
CLIENT_URL=https://your-frontend-domain.com
PORT=3001
```

### Database
1. Create a PostgreSQL instance (Railway, Supabase, Neon, etc.)
2. Set `DATABASE_URL` to the connection string
3. Run `npx prisma db push` to apply the schema
4. Optionally run `npx prisma db seed` for sample data

## API Reference

### Authentication
```
POST  /api/auth/register    # Create user account
POST  /api/auth/login       # Authenticate and receive tokens
POST  /api/auth/refresh     # Refresh access token via cookie
POST  /api/auth/logout      # Clear refresh token
GET   /api/auth/me          # Get current user profile
PUT   /api/auth/me          # Update user profile
```

### Workspaces
```
GET    /api/workspaces                              # List user's workspaces
POST   /api/workspaces                              # Create workspace
GET    /api/workspaces/:id                          # Get workspace details
PUT    /api/workspaces/:id                          # Update workspace (owner only)
DELETE /api/workspaces/:id                          # Delete workspace (owner only)
POST   /api/workspaces/:id/members                  # Add member
DELETE /api/workspaces/:workspaceId/members/:userId # Remove member
```

### Boards
```
GET    /api/workspaces/:id/boards  # List boards in workspace
POST   /api/workspaces/:id/boards  # Create board in workspace
GET    /api/boards/:id             # Get board with columns and cards
PUT    /api/boards/:id             # Update board
DELETE /api/boards/:id             # Delete board
```

### System
```
GET /api/health  # Health check
```

## Troubleshooting

**Vite cache issues:**
```bash
rm -rf client/node_modules/.vite
npm run dev
```

**Database connection errors:**
```bash
# Verify PostgreSQL is running
pg_ctl status

# Regenerate Prisma client
cd server && npx prisma generate
```

**Port conflicts:**
```bash
lsof -ti:5173 | xargs kill -9
lsof -ti:3001 | xargs kill -9
```

**JWT errors:** Ensure both JWT secrets are at least 32 characters and that `CLIENT_URL` matches your frontend origin exactly.

**Clean reinstall:**
```bash
rm -rf node_modules client/node_modules server/node_modules client/dist server/dist
npm run install:all
```

## Project Status

### Completed
- Project setup: React + TypeScript + Vite + Node.js + Express + PostgreSQL
- Database schema: Users, Workspaces, Members, Boards, Columns, Cards with migrations
- Authentication: JWT-based auth with refresh tokens and HTTP-only cookies
- REST API: Workspaces and boards with validation and middleware
- Frontend: Component-based React app with routing and context state
- Workspace management: Full CRUD
- Board management: Create and organize boards within workspaces
- Responsive UI: Mobile-first design with sidebar navigation
- Error handling: Error boundaries and comprehensive user feedback

### In Progress
- Column and card management UI (schema and API groundwork in place)
- Drag-and-drop card reordering using @dnd-kit

### Planned
- Real-time collaboration via Socket.io
- Card assignments, due dates, descriptions, and checklists
- File attachments and comments
- User invitations and role-based permissions
- Search and filtering
- GitHub, Slack, and email integrations

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make changes following the coding standards below
4. Commit with descriptive messages using conventional commits: `git commit -m 'feat: add card drag-and-drop'`
5. Push and open a Pull Request with a detailed description

### Coding Standards
- Full TypeScript — avoid `any` unless strictly necessary
- Functional React components with TypeScript interfaces
- RESTful API endpoints with appropriate HTTP status codes
- Prisma schema with proper relations and constraints

## License

MIT License — see [LICENSE](LICENSE) for details.
