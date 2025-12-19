# Smart Budget - AI-Powered Finance Tracker 💰

> Graduation project for building an intelligent expense tracking application with AI-powered categorization

## 📋 Project Overview

Smart Budget is a modern web application that helps users track expenses effortlessly using AI-powered categorization. Over 60% of adults struggle with expense tracking - this app makes it automatic and insightful.

### Key Features
- ✨ **AI-Powered Categorization**: Automatic expense categorization using GPT-3.5
- 🔐 **Secure Authentication**: Email/password auth with NextAuth.js
- 💰 **Smart Budgeting**: Set budgets with real-time progress tracking
- 📊 **Visual Dashboard**: Interactive charts showing spending patterns
- 📥 **CSV Export**: Download your financial data anytime
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile

**Current Progress: ~40% Complete** (Backend APIs complete, Frontend UI in progress)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- PostgreSQL database (local or Supabase)
- OpenAI API key

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
# Copy .env.local and add your credentials
# See Environment Variables section below

# 3. Set up database
npx prisma migrate dev --name init
npx prisma generate

# 4. Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

### Environment Variables

Create `.env.local` with:

```env
# Database (Get from Supabase or use local PostgreSQL)
DATABASE_URL="postgresql://user:password@localhost:5432/finance_tracker"

# NextAuth.js (Generate secret: openssl rand -base64 32)
NEXTAUTH_SECRET="your-secret-here"
NEXTAUTH_URL="http://localhost:3000"

# OpenAI API (Get from https://platform.openai.com)
OPENAI_API_KEY="sk-..."
```

## 🏗️ Tech Stack

- **Framework**: Next.js 16.1 (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Auth**: NextAuth.js
- **AI**: OpenAI GPT-3.5 Turbo
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Forms**: React Hook Form + Zod

## ✅ What's Been Built

### Backend (Complete)
- ✅ Authentication system (register, login, sessions)
- ✅ Expense CRUD API (create, read, update, delete)
- ✅ AI categorization service with fallback
- ✅ Budget management API
- ✅ Dashboard statistics API
- ✅ CSV export API
- ✅ Database schema with 5 models

### Frontend (In Progress)
- ✅ Login & registration pages
- ✅ Auth forms with validation
- 🚧 Dashboard (TO DO)
- 🚧 Expense management UI (TO DO)
- 🚧 Budget management UI (TO DO)
- 🚧 Charts & visualizations (TO DO)

## 🔌 API Endpoints

### Authentication
- `POST /api/register` - Create new user
- `POST /api/auth/[...nextauth]` - NextAuth handlers

### Expenses
- `GET /api/expenses` - List expenses (with filters)
- `POST /api/expenses` - Create expense with AI categorization
- `GET /api/expenses/[id]` - Get single expense
- `PUT /api/expenses/[id]` - Update expense
- `DELETE /api/expenses/[id]` - Delete expense

### Budgets
- `GET /api/budgets` - List budgets with progress
- `POST /api/budgets` - Create budget
- `PUT /api/budgets/[id]` - Update budget
- `DELETE /api/budgets/[id]` - Delete budget

### AI & Analytics
- `POST /api/ai/categorize` - Categorize expense
- `GET /api/dashboard/stats` - Dashboard statistics

### Exports
- `GET /api/exports/csv` - Export expenses as CSV

## 🤖 AI Categorization

14 predefined categories:
🍽️ Food & Dining | 🚗 Transportation | 🛍️ Shopping | 🎬 Entertainment | 📄 Bills & Utilities | 🏥 Healthcare | 📚 Education | ✈️ Travel | 💇 Personal Care | 🏠 Housing | 🛡️ Insurance | 💰 Savings | 🎁 Gifts | 📦 Other

**Target Accuracy**: 80%+ on 100 diverse expenses

## 📚 Documentation

- [IMPLEMENTATION_GUIDE.md](../IMPLEMENTATION_GUIDE.md) - Complete implementation guide
- [PROGRESS_SUMMARY.md](../PROGRESS_SUMMARY.md) - Current status and next steps

## 🎯 Next Steps

1. Set up database (Supabase recommended)
2. Add API keys to `.env.local`
3. Run migrations: `npx prisma migrate dev`
4. Test auth system (register & login)
5. Build frontend UI components (see PROGRESS_SUMMARY.md)

## 📝 Helpful Commands

```bash
npm run dev              # Start dev server
npm run build            # Build for production
npx prisma studio        # Visual database browser
npx prisma migrate dev   # Create and apply migrations
npx prisma generate      # Generate Prisma Client
```

## 🚀 Deployment

Deploy to Vercel + Supabase (see IMPLEMENTATION_GUIDE.md for details)

---

**For detailed implementation steps and graduation project requirements, see [IMPLEMENTATION_GUIDE.md](../IMPLEMENTATION_GUIDE.md)**
