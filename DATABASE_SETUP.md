# Database Setup - HR Command Center

## Quick Setup

```bash
# 1. Install dependencies (jika belum)
npm install

# 2. Create/update database tables
npm run db:push

# 3. Seed sample data
npm run db:seed

# 4. (Optional) View database dengan GUI
npm run db:studio
```

## Database Scripts

| Script | Command | Keterangan |
|--------|---------|------------|
| `db:push` | `npm run db:push` | Push schema ke database |
| `db:seed` | `npm run db:seed` | Isi data sample |
| `db:studio` | `npm run db:studio` | Open Drizzle Studio GUI |
| `db:generate` | `npm run db:generate` | Generate migration files |
| `db:migrate` | `npm run db:migrate` | Run migrations |

## File Structure

```
src/db/
├── schema.ts    # Table definitions
├── index.ts     # Database connection
└── seed.ts      # Sample data seeder

data/
└── local.db     # SQLite database file
```

## Sample Data

| Table | Count |
|-------|-------|
| Candidates (Recruitment) | 6 |
| Employees (MP Existing) | 4 |
| Tasks | 8 |
| Users | 3 |
| Team Members | 4 |

## Next Steps

1. **Connect routes to database** - Replace `sampleCandidates`, `sampleTasks` with db queries
2. **Add API routes** - POST/PUT/DELETE for CRUD operations
3. **Dashboard real data** - Query dashboard stats from DB
