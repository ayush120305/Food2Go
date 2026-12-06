# Database Migrations

Use this directory to store forward and rollback schema migration files.

## Guidelines
- Naming convention: `YYYYMMDD_HHMMSS_<action_description>.sql` (e.g., `20260910_120000_add_coupons_table.sql`)
- Can be executed via `psql` (PostgreSQL), `mysql`, or ORM migration runners (Prisma / Knex / Sequelize).