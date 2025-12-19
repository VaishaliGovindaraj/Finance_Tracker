# ✅ Quick Start Checklist - Smart Budget Setup

**Total Time: ~15 minutes**

Print this out or keep it open while setting up!

---

## 📝 Step-by-Step Checklist

### ☐ STEP 1: Supabase (5 minutes)

1. ☐ Go to [https://supabase.com](https://supabase.com)
2. ☐ Sign up / Log in
3. ☐ Click "New Project"
4. ☐ Fill in:
   - Project Name: `Smart Budget`
   - Password: ________________ (SAVE THIS!)
   - Region: (choose closest to you)
5. ☐ Wait 2-3 minutes for setup
6. ☐ Go to: Project Settings → Database
7. ☐ Copy "Connection string" (URI format)
8. ☐ Replace `[YOUR-PASSWORD]` with your actual password

**Your Connection String:**
```
postgresql://postgres:YOUR-PASSWORD@db.xxx.supabase.co:5432/postgres
```

---

### ☐ STEP 2: OpenAI (3 minutes)

1. ☐ Go to [https://platform.openai.com](https://platform.openai.com)
2. ☐ Sign up / Log in
3. ☐ Go to API Keys (top right profile → View API keys)
4. ☐ Click "Create new secret key"
5. ☐ Name it: `Smart Budget`
6. ☐ Copy the key (starts with `sk-...`)

**Your API Key:**
```
sk-proj-________________
```

---

### ☐ STEP 3: Generate Secret (1 minute)

Open terminal and run:
```bash
openssl rand -base64 32
```

**Your Secret:**
```
________________
```

---

### ☐ STEP 4: Update .env.local (2 minutes)

1. ☐ Open: `Finance_Tracker/finance_tracker/.env.local`
2. ☐ Replace these three values:

```env
DATABASE_URL="postgresql://postgres:YOUR-PASSWORD@db.xxx.supabase.co:5432/postgres"

NEXTAUTH_SECRET="your-generated-secret-from-step-3"

OPENAI_API_KEY="sk-proj-your-key-from-step-2"
```

3. ☐ Save the file

---

### ☐ STEP 5: Initialize Database (2 minutes)

Run these commands:

```bash
cd Finance_Tracker/finance_tracker

npx prisma migrate dev --name init

npx prisma generate
```

**Expected output:** ✔ Migration applied successfully

---

### ☐ STEP 6: Start Server (1 minute)

```bash
npm run dev
```

**Expected output:** ✓ Ready in 2.5s

---

### ☐ STEP 7: Test Everything (5 minutes)

1. ☐ Open: [http://localhost:3000/register](http://localhost:3000/register)
2. ☐ Create account:
   - Name: Your Name
   - Email: test@example.com
   - Password: password123
3. ☐ Login at: [http://localhost:3000/login](http://localhost:3000/login)
4. ☐ Should redirect to `/dashboard` (404 is OK!)
5. ☐ Check Supabase Table Editor - see your user ✅

---

## 🎉 You're Done! What's Next?

☐ Read `PROGRESS_SUMMARY.md` for what to build next

☐ Start building Dashboard UI (Days 4-5 of your timeline)

☐ Build Expense Management UI (Days 6-7)

---

## 🆘 Quick Troubleshooting

**Problem: Can't connect to database**
- ✓ Check DATABASE_URL has your actual password
- ✓ Check Supabase project is running

**Problem: OpenAI API error**
- ✓ Check OPENAI_API_KEY is correct
- ✓ Check you have credit at platform.openai.com

**Problem: Authentication fails**
- ✓ Check NEXTAUTH_SECRET is set
- ✓ Restart dev server: `npm run dev`

---

## 📚 Detailed Guides

- **Full Setup**: `SUPABASE_SETUP_GUIDE.md`
- **What to Build**: `PROGRESS_SUMMARY.md`
- **Complete Guide**: `IMPLEMENTATION_GUIDE.md`

---

**Ready to code? Let's build your graduation project! 🚀**
