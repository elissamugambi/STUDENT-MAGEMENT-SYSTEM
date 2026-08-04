# Student Management System

A modern student management system built with Next.js, TypeScript, Prisma, and Tailwind CSS.

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env.local` in the repository root with these values:
   ```bash
   DATABASE_URL="mongodb://user:password@localhost:27017/student_management_system"
   NEXTAUTH_SECRET="your-secret-key-here"
   NEXTAUTH_URL="http://localhost:3000"

   EMAIL_HOST="smtp.gmail.com"
   EMAIL_PORT="587"
   EMAIL_USER="your-email@gmail.com"
   EMAIL_PASSWORD="your-app-password"

   NEXT_PUBLIC_UPLOAD_KEY="your-uploadthing-key"
   UPLOAD_SECRET="your-uploadthing-secret"
   ```

3. Generate Prisma client and push the schema to MongoDB:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

   If you want to lock the app to port `3000`, start the server explicitly with:
   ```bash
   npm run dev:3000
   ```

5. Open the app in the browser:
   ```bash
   http://localhost:3000
   ```

## Recommended Commands

- `npm install` — install dependencies
- `npm run dev` — start development server
- `npm run build` — run production build
- `npm run start` — start production server after build
- `npm run lint` — run ESLint checks
- `npm run prisma:generate` — generate Prisma client
- `npm run prisma:push` — push Prisma schema to MongoDB
- `npm run prisma:studio` — open Prisma Studio

## Docker / Container Run

### Run with Docker Compose
```bash
docker compose up --build
```

Then open:
```text
http://localhost:3000
```

### Build the image manually
```bash
docker build -t student-management-system .
docker run -p 3000:3000 student-management-system
```

## Default Credentials

Use these example accounts for local testing:

- **Admin**
  - Email: `admin@example.com`
  - Password: `admin123`

- **Teacher**
  - Email: `teacher@example.com`
  - Password: `teacher123`

- **Student**
  - Email: `student@example.com`
  - Password: `student123`

## Project Structure

```
src/
├── app/                    # Next.js App Router pages and route groups
│   ├── (auth)/            # Authentication routes
│   ├── (dashboard)/       # Dashboard and protected routes
│   ├── api/               # Server API routes
│   └── page.tsx           # Home / landing page
├── components/            # Reusable UI components
│   ├── ui/               # Design system primitives
│   ├── common/           # Layout components (Navbar, Sidebar)
│   └── dashboard/        # Dashboard-specific UI
├── lib/                  # Utility modules and helpers
├── hooks/                # Custom React hooks
├── store/                # Zustand state management
├── actions/              # Server actions and helpers
├── validators/           # Zod validation schemas
├── types/                # TypeScript types
├── utils/                # General helper functions
└── config/               # Configuration files
```

## API Routes

### Authentication
- `POST /api/auth/login` — User login
- `POST /api/auth/register` — User registration
- `POST /api/auth/logout` — User logout
- `GET /api/auth/me` — Get current user

### Students
- `GET /api/students` — Get all students
- `POST /api/students` — Create a student
- `GET /api/students/[id]` — Get a student by ID
- `PUT /api/students/[id]` — Update a student
- `DELETE /api/students/[id]` — Delete a student

### Teachers
- `GET /api/teachers` — Get all teachers
- `POST /api/teachers` — Create a teacher
- `GET /api/teachers/[id]` — Get a teacher by ID
- `PUT /api/teachers/[id]` — Update a teacher
- `DELETE /api/teachers/[id]` — Delete a teacher

### Classes
- `GET /api/classes` — Get all classes
- `POST /api/classes` — Create a class
- `GET /api/classes/[id]` — Get a class by ID
- `PUT /api/classes/[id]` — Update a class
- `DELETE /api/classes/[id]` — Delete a class

## Features Implemented

- Authentication and registration
- Role-based dashboard access
- Student management
- Teacher management
- Class management
- Responsive UI with Tailwind
- Form validation using Zod
- TypeScript support
- Prisma ORM database access

## Technology Stack

- **Framework**: Next.js 15
- **UI**: React 18 + Tailwind CSS
- **Database**: MongoDB + Prisma
- **Forms**: React Hook Form + Zod
- **State**: Zustand
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Charts**: Recharts

## Notes

- If port `3000` is occupied, Next.js may choose the next available port by default.
- To keep the app on `3000`, use `npm run dev:3000` and stop any other process using port `3000` first.
- If localhost refuses to connect, verify the server startup output and try the correct port.
- Run `npm run build` before deploying.
- Keep `.env.local` private and do not commit it.
