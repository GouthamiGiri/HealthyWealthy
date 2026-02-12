# PostgreSQL Database Setup

To store orders persistently, set up PostgreSQL and configure the app.

## 1. Install PostgreSQL

- Download from https://www.postgresql.org/download/
- Or use Docker: `docker run -d -p 5432:5432 -e POSTGRES_PASSWORD=yourpass postgres`

## 2. Create Database

```sql
CREATE DATABASE healthy_wealthy;
```

## 3. Run Schema

```bash
psql -U postgres -d healthy_wealthy -f database/schema.sql
```

Or connect and paste the contents of `database/schema.sql`.

## 4. Configure Environment

Copy `.env.example` to `.env` and set:

```
PGHOST=localhost
PGPORT=5432
PGUSER=postgres
PGPASSWORD=your_password
PGDATABASE=healthy_wealthy
```

## 5. Restart Server

```bash
npm start
```

The server will connect to PostgreSQL. If not configured, it falls back to in-memory storage (orders lost on restart).
