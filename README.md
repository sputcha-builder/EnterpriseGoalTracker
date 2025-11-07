# Enterprise Goal Tracker

A web-based goal tracking application for executing annual strategic plans across organizational hierarchy (EVP → VP → Director levels).

## Features

- **Hierarchical Goal Management**: EVP, VP, and Director level goals with parent-child relationships
- **Role-Based Access Control**: EVP, VP, Director, Program Manager, and Admin roles
- **Progress Tracking**: Update progress percentage, health status (Red/Yellow/Green), and status updates
- **Goal Dependencies**: Track cross-organizational dependencies
- **Lock/Unlock Workflow**: Program Managers can lock goal hierarchies for reviews
- **Email-Based Authentication**: Simple email authentication (ready for SSO integration)

## Tech Stack

- **Frontend**: Next.js 14 (App Router) with TypeScript
- **Styling**: Tailwind CSS v4
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: Iron Session (email-based)
- **Hosting**: Render

## Getting Started

### Prerequisites

- Node.js 18+ installed
- PostgreSQL database

### Local Development

1. Clone the repository:
```bash
git clone <repository-url>
cd EnterpriseGoalTracker
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your database connection string:
```
DATABASE_URL="postgresql://user:password@localhost:5432/goaltracker?schema=public"
SESSION_SECRET="your-random-secret-key-at-least-32-characters"
```

4. Set up the database:
```bash
# Push the schema to your database
npm run db:push

# Or run migrations (if you've created them)
npm run db:migrate
```

5. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Schema

The application uses the following main models:

- **User**: Users with roles (EVP, VP, DIRECTOR, PROGRAM_MANAGER, ADMIN)
- **Goal**: Goals with hierarchy, status tracking, and dependencies
- **GoalUpdater**: Additional users who can update goals
- **GoalDependency**: Cross-organizational goal dependencies
- **StatusUpdate**: Versioned history of goal progress updates
- **GoalLock**: Lock management for review workflows
- **ReviewDate**: Calendar of review dates for Program Managers

## Deployment on Render

### Automatic Deployment

1. Push your code to GitHub
2. Connect your repository to Render
3. Render will automatically detect the `render.yaml` file
4. Add the following environment variables in Render dashboard:
   - `SESSION_SECRET`: A random secure string (will be auto-generated)
   - `DATABASE_URL`: Will be automatically set from the PostgreSQL database

### Manual Setup

1. Create a new Web Service on Render
2. Connect your repository
3. Create a PostgreSQL database
4. Set environment variables:
   - `DATABASE_URL`: Connection string from your Render PostgreSQL
   - `SESSION_SECRET`: Random secure string
   - `PRISMA_ENGINES_CHECKSUM_IGNORE_MISSING`: "1"
5. Build command: `npm install && npx prisma generate && npm run build`
6. Start command: `npm start`

### After Deployment

After your first deployment, you'll need to push the database schema:

```bash
# Using Render Shell or locally with production DATABASE_URL
npx prisma db push
```

## Creating Initial Users

Since authentication is email-based, you'll need to manually create users in your database. You can use Prisma Studio:

```bash
npx prisma studio
```

Or create a seed script to add initial users.

## Project Structure

```
├── app/
│   ├── api/
│   │   └── auth/          # Authentication API routes
│   ├── dashboard/         # Dashboard pages
│   ├── login/             # Login page
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   └── Navigation.tsx     # Navigation component
├── lib/
│   ├── prisma.ts          # Prisma client instance
│   └── session.ts         # Session management
├── prisma/
│   └── schema.prisma      # Database schema
├── middleware.ts          # Next.js middleware for auth
├── render.yaml            # Render deployment config
└── README.md
```

## User Roles & Permissions

- **EVP**: See all company goals
- **VP**: See all goals within their EVP organization
- **Director**: See all goals within their EVP organization
- **Program Manager**: See and manage goals in their assigned EVP org, can lock/unlock goals
- **Admin**: See everything, manage users

## Roadmap

### Phase 1 (Current - MVP)
- ✅ User management and roles
- ✅ Basic authentication
- ✅ Database schema
- ✅ Navigation structure
- 🔄 Goal CRUD with hierarchy
- 🔄 Basic progress updates
- 🔄 Lock/unlock functionality

### Phase 2
- AI validation for goal definitions
- Dependencies management UI
- Hierarchy/tree visualization
- Review dashboard with filters
- Calendar view

### Phase 3
- Notifications
- Attachments
- Full versioning/audit trail
- Advanced analytics
- SSO integration

## Contributing

This is an internal enterprise application. Contact the development team for contribution guidelines.

## License

Internal use only.
