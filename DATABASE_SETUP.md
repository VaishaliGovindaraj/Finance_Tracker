# Database Configuration Guide

## Local Development with Docker (Recommended)

### Prerequisites
- Docker Desktop installed (get from docker.com)

### Start Database
```bash
# From Finance_Tracker directory
docker-compose up -d
```

### Connection String
```env
DATABASE_URL="postgresql://postgres:postgres123@localhost:5432/finance_tracker"
```

### Useful Commands
```bash
# Start database
docker-compose up -d

# Stop database
docker-compose down

# View logs
docker-compose logs -f postgres

# Restart database
docker-compose restart

# Remove database (careful - deletes data!)
docker-compose down -v
```

### Connect with Prisma
```bash
cd finance_tracker
npx prisma migrate dev --name init
npx prisma studio  # Visual database browser
```

---

## Alternative: Neon (Cloud PostgreSQL)

### Setup
1. Go to https://neon.tech
2. Sign up (free)
3. Create project: "Smart Budget"
4. Copy connection string

### Connection String Format
```env
DATABASE_URL="postgresql://user:password@ep-xxx.neon.tech/dbname?sslmode=require"
```

---

## Alternative: Railway

### Setup
1. Go to https://railway.app
2. Sign up with GitHub
3. New Project → Provision PostgreSQL
4. Copy connection string from PostgreSQL service

### Connection String Format
```env
DATABASE_URL="postgresql://postgres:password@xxx.railway.internal:5432/railway"
```

---

## Troubleshooting

### Docker: "port 5432 already in use"
```bash
# Check what's using port 5432
lsof -i :5432

# If it's another postgres, stop it:
sudo service postgresql stop  # Linux
brew services stop postgresql  # Mac
```

### Docker: "Cannot connect to Docker daemon"
- Make sure Docker Desktop is running

### Prisma: "Can't reach database server"
- Check database is running: `docker-compose ps`
- Check connection string in .env.local
- Try: `docker-compose restart`

---

## Production Deployment

When ready to deploy, create production database:
- **Neon**: Create new project, use different connection string
- **Railway**: Deploy alongside your app
- **Vercel Postgres**: One-click setup in Vercel dashboard

Keep development and production databases separate!
