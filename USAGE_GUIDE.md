# Usage Guide

## How to use the project

### 1. Install and start
- Install dependencies: npm install
- Start the app: npm run dev
- Open: http://localhost:3000

### 2. First run experience
- Open the login page.
- Use the built-in demo data button to create sample records quickly.
- Or sign in with the built-in demo credentials:
  - Admin: admin@example.com / admin123
  - Teacher: teacher@example.com / teacher123
  - Student: student@example.com / student123

### 3. What each role can do
- Admin dashboard:
  - Review school metrics
  - Manage students, teachers, and classes
  - Open reports and operations panels
  - Upload/import bulk student or teacher data
  - Send notifications
- Teacher dashboard:
  - Access teacher-related workflows and views
- Student dashboard:
  - Review profile, attendance, and fee information

### 4. Key workflows
- Student management: create, update, delete, and review students
- Teacher management: manage teaching staff and teacher details
- Class management: create classes and link teachers
- Reports: view summary and analytics data
- Notifications: send messages through the admin operations panel
- Imports: upload CSV files for students and teachers
- Exports: generate transcript and attendance certificate PDFs

### 5. Required environment
The app expects a MongoDB connection and a working local environment file. The repository already includes an example environment file.

### 5.1 Prisma setup (if using Prisma)
- Ensure `prisma` and `@prisma/client` are installed (the project pins compatible versions).
- After `npm install`, generate the Prisma client (this project runs `prisma generate` automatically via `postinstall`).
- To run manually: `npx prisma generate --schema=prisma/schema.prisma`.
- Make sure your `.env` contains any connection strings referenced by `prisma/schema.prisma` before running migrations or generating the client.

### 6. Important notes
- The email feature works in development mode even without real SMTP credentials by logging the message to the console.
- CSV import and PDF export are implemented but should still be tested with your own real data before production use.
- The current demo accounts and seed flow are useful for testing, but production data should be created and managed through the app.

### 7. Recommended next steps
- Connect a real SMTP provider for email delivery
- Add real file storage for uploaded documents and photos
- Add role-specific permissions for stronger access control
- Add production monitoring and backups
