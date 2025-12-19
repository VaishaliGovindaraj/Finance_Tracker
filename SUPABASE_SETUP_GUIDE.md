# 🚀 Supabase Setup Guide - Step by Step

This guide will walk you through setting up your Smart Budget app with Supabase from start to finish.

**Estimated Time: 15 minutes**

---

## 📋 Prerequisites

- ✅ Supabase account (we'll create this together)
- ✅ OpenAI account (for AI categorization)
- ✅ Your project files (already set up)

---

## STEP 1: Create Supabase Project (5 minutes)

### 1.1 Sign Up / Log In to Supabase

1. Go to [https://supabase.com](https://supabase.com)
2. Click **"Start your project"** or **"Sign In"**
3. Sign in with **GitHub** (recommended) or email

### 1.2 Create New Project

1. Once logged in, you'll see your dashboard
2. Click the **"New Project"** button (green button)
3. Fill in the project details:

   **Organization**: Select your organization (or create one)

   **Project Name**: `Smart Budget` (or any name you like)

   **Database Password**: Create a **strong password**
   - ⚠️ **IMPORTANT**: Save this password! You'll need it later
   - Example: `MySecurePassword123!`
   - Write it down or save in a password manager

   **Region**: Choose closest to you
   - `East US (North Virginia)` - if you're in US East
   - `West US (Oregon)` - if you're in US West
   - `Europe (Frankfurt)` - if you're in Europe
   - `Southeast Asia (Singapore)` - if you're in Asia

   **Pricing Plan**: Free (default)

4. Click **"Create new project"**
5. ⏳ Wait 2-3 minutes for the database to set up

---

## STEP 2: Get Your Database Connection String (3 minutes)

### 2.1 Navigate to Database Settings

1. Once your project is ready, you'll be on the Project Dashboard
2. On the left sidebar, click **"Project Settings"** (gear icon at bottom)
3. Click **"Database"** in the settings menu

### 2.2 Get Connection String

Scroll down to the **"Connection string"** section. You'll see several options:

**Option 1: URI (Recommended)**
1. Click on **"URI"** tab
2. You'll see a connection string like:
   ```
   postgresql://postgres:[YOUR-PASSWORD]@db.xxx.supabase.co:5432/postgres
   ```
3. Click the **"Copy"** button
4. Replace `[YOUR-PASSWORD]` with the password you created in Step 1.2

**Example:**
```
Before: postgresql://postgres:[YOUR-PASSWORD]@db.abc123.supabase.co:5432/postgres
After:  postgresql://postgres:MySecurePassword123!@db.abc123.supabase.co:5432/postgres
```

**⚠️ IMPORTANT**: Keep this connection string safe! Don't share it publicly.

---

## STEP 3: Get OpenAI API Key (3 minutes)

### 3.1 Sign Up for OpenAI

1. Go to [https://platform.openai.com](https://platform.openai.com)
2. Click **"Sign up"** or **"Log in"**
3. Create account (you can use Google/Microsoft)
4. You'll get **$5 free credit** (enough for testing!)

### 3.2 Create API Key

1. Once logged in, click your profile (top right)
2. Click **"View API Keys"** or go to [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)
3. Click **"Create new secret key"**
4. Give it a name: `Smart Budget Finance Tracker`
5. Click **"Create secret key"**
6. **Copy the key** (starts with `sk-...`)
   - ⚠️ **IMPORTANT**: You can only see this once! Save it now.
   - Example: `sk-proj-abcd1234efgh5678...`

---

## STEP 4: Generate NextAuth Secret (1 minute)

### 4.1 Generate Secret Key

Open your terminal and run:

```bash
openssl rand -base64 32
```

**Output example:**
```
xK8pQm2nR7vW9yB3cE5fH6jL1mN4oP8qS0tU2vX5yZ8=
```

**Copy this output** - this is your NextAuth secret.

---

## STEP 5: Update Environment Variables (2 minutes)

### 5.1 Navigate to Your Project

```bash
cd Finance_Tracker/finance_tracker
```

### 5.2 Open `.env.local` File

Open the `.env.local` file in your code editor.

### 5.3 Update the File

Replace the placeholders with your actual values:

```env
# Database - Supabase Connection String
DATABASE_URL="postgresql://postgres:MySecurePassword123!@db.abc123.supabase.co:5432/postgres"

# NextAuth - Your generated secret
NEXTAUTH_SECRET="xK8pQm2nR7vW9yB3cE5fH6jL1mN4oP8qS0tU2vX5yZ8="
NEXTAUTH_URL="http://localhost:3000"

# OpenAI API - Your API key
OPENAI_API_KEY="sk-proj-abcd1234efgh5678..."

# Application Settings
NODE_ENV="development"
```

**Save the file** (Ctrl+S or Cmd+S)

---

## STEP 6: Initialize Database (3 minutes)

Now let's set up your database schema!

### 6.1 Run Prisma Migrations

```bash
# Make sure you're in the finance_tracker directory
cd Finance_Tracker/finance_tracker

# Run the migration
npx prisma migrate dev --name init
```

**What you'll see:**
```
Environment variables loaded from .env.local
Prisma schema loaded from prisma/schema.prisma
Datasource "db": PostgreSQL database "postgres"

Applying migration `20231219000000_init`

The following migration(s) have been created and applied from new schema changes:

migrations/
  └─ 20231219000000_init/
    └─ migration.sql

Your database is now in sync with your schema.

✔ Generated Prisma Client
```

### 6.2 Generate Prisma Client

```bash
npx prisma generate
```

**What you'll see:**
```
✔ Generated Prisma Client to ./node_modules/@prisma/client
```

---

## STEP 7: Verify Database Setup (2 minutes)

### 7.1 Open Prisma Studio

```bash
npx prisma studio
```

This opens a visual database browser at [http://localhost:5555](http://localhost:5555)

**What you should see:**
- User (empty table)
- Expense (empty table)
- Budget (empty table)
- Category (empty table)
- Account (empty table)
- Session (empty table)

✅ If you see these tables, your database is set up correctly!

### 7.2 Check in Supabase Dashboard

1. Go back to your Supabase dashboard
2. Click **"Table Editor"** on the left sidebar
3. You should see all your tables:
   - User
   - Expense
   - Budget
   - Category
   - Account
   - Session

✅ Perfect! Your database is ready.

---

## STEP 8: Start Your Development Server (1 minute)

```bash
# Make sure you're in finance_tracker directory
npm run dev
```

**What you'll see:**
```
▲ Next.js 16.1.0
- Local:        http://localhost:3000
- Environments: .env.local

✓ Starting...
✓ Ready in 2.5s
```

---

## STEP 9: Test Your Setup (5 minutes)

### 9.1 Test Registration

1. Open your browser: [http://localhost:3000/register](http://localhost:3000/register)

2. Fill in the form:
   - **Name**: Your Name
   - **Email**: test@example.com
   - **Password**: password123
   - **Confirm Password**: password123

3. Click **"Create account"**

4. ✅ You should be redirected to the login page with a success message

### 9.2 Test Login

1. Go to: [http://localhost:3000/login](http://localhost:3000/login)

2. Enter:
   - **Email**: test@example.com
   - **Password**: password123

3. Click **"Sign in"**

4. ✅ You should be redirected to `/dashboard`
   - It will show a 404 page (that's expected - we haven't built the dashboard UI yet)
   - The important thing is that you're logged in!

### 9.3 Verify in Supabase

1. Go to Supabase dashboard
2. Click **"Table Editor"** → **"User"** table
3. ✅ You should see your user record!

### 9.4 Test AI Categorization

1. Make sure you're logged in
2. Open browser console (F12 → Console tab)
3. Run this JavaScript code:

```javascript
fetch('/api/ai/categorize', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ description: 'Starbucks coffee' })
})
.then(r => r.json())
.then(d => console.log(d))
```

4. ✅ You should see output like:
```json
{
  "category": "Food & Dining",
  "description": "Starbucks coffee",
  "responseTime": 1234
}
```

---

## 🎉 SUCCESS! You're All Set Up!

### What You've Accomplished:

✅ Created Supabase project with PostgreSQL database
✅ Set up OpenAI API for AI categorization
✅ Configured all environment variables
✅ Initialized database with Prisma
✅ Created your first user account
✅ Verified authentication works
✅ Tested AI categorization

---

## 🚀 What's Next?

Now you're ready to start building the UI! Here's your roadmap:

### Phase 1: Build Dashboard (2 days)
- Create main dashboard page
- Add expense form component
- Add expense list component

### Phase 2: Add Budgets (2 days)
- Create budget form
- Add budget tracking with progress bars

### Phase 3: Add Visualizations (2 days)
- Add charts with Recharts
- Connect to dashboard stats API

### Phase 4: Polish & Deploy (2 days)
- Make responsive
- Add error handling
- Deploy to Vercel

### Phase 5: Testing & Documentation (3 days)
- AI accuracy testing
- User testing
- Write report
- Create presentation

---

## 📚 Important Files Reference

### Environment Variables
- **File**: `Finance_Tracker/finance_tracker/.env.local`
- Contains your database URL, API keys, and secrets

### Database Schema
- **File**: `Finance_Tracker/finance_tracker/prisma/schema.prisma`
- Defines your database structure

### Next Steps Guide
- **File**: `Finance_Tracker/PROGRESS_SUMMARY.md`
- Detailed roadmap of what to build next

---

## 🆘 Troubleshooting

### Issue: "Can't connect to database"

**Check:**
1. Is your DATABASE_URL correct in `.env.local`?
2. Did you replace `[YOUR-PASSWORD]` with your actual password?
3. Is your Supabase project running? (check dashboard)

**Fix:**
```bash
# Test connection
npx prisma db push
```

### Issue: "Invalid OpenAI API key"

**Check:**
1. Did you copy the full API key (starts with `sk-`)?
2. Do you have credit remaining? (check platform.openai.com)

**Fix:**
- Create a new API key in OpenAI dashboard
- Update OPENAI_API_KEY in `.env.local`
- Restart dev server: `npm run dev`

### Issue: "Authentication not working"

**Check:**
1. Is NEXTAUTH_SECRET set in `.env.local`?
2. Is NEXTAUTH_URL set to `http://localhost:3000`?

**Fix:**
```bash
# Generate new secret
openssl rand -base64 32

# Update .env.local with new secret
# Restart server: npm run dev
```

### Issue: "Module not found" errors

**Fix:**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Restart server
npm run dev
```

---

## 🔐 Security Reminders

⚠️ **NEVER commit `.env.local` to Git**
- It's already in `.gitignore`
- Contains sensitive credentials

⚠️ **Keep your secrets safe**
- Database password
- OpenAI API key
- NextAuth secret

⚠️ **For production**
- Use different credentials
- Enable row-level security in Supabase
- Use environment variables in Vercel

---

## 💡 Useful Commands

```bash
# Development
npm run dev                    # Start dev server
npm run build                  # Build for production

# Database
npx prisma studio              # Visual database browser
npx prisma migrate dev         # Create new migration
npx prisma generate            # Generate Prisma Client
npx prisma db push             # Push schema changes (dev only)

# View database in Supabase
# Go to: https://supabase.com/dashboard
# Click: Table Editor
```

---

## 📞 Need Help?

If you get stuck:

1. **Check error messages** - They usually tell you what's wrong
2. **Review this guide** - Make sure you followed all steps
3. **Check documentation**:
   - PROGRESS_SUMMARY.md - What to build next
   - IMPLEMENTATION_GUIDE.md - Detailed guide
   - GETTING_STARTED.md - General setup

---

## ✅ Final Checklist

Before moving on, make sure:

- [ ] Supabase project created
- [ ] Database connection string copied
- [ ] OpenAI API key obtained
- [ ] NextAuth secret generated
- [ ] `.env.local` file updated with all values
- [ ] Prisma migrations run successfully
- [ ] Dev server starts without errors
- [ ] Can register a new user
- [ ] Can log in successfully
- [ ] Can see user in Supabase Table Editor
- [ ] AI categorization API responds correctly

---

## 🎯 You're Ready to Build!

Congratulations! Your backend is fully set up and working. Now it's time to build the frontend UI.

**Start here**: Open `PROGRESS_SUMMARY.md` to see what to build next.

**Next component to build**: Dashboard page with expense form

Good luck with your graduation project! 🚀🎓
