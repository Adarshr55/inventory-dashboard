
# Inventory Dashboard

## Tech Stack
- Next.js (App Router)
- Tailwind CSS
- Recharts

## Features
- Inventory table with filters and search
- Stock status indicators
- Edit reorder point and notes (modal)
- Charts (bar + pie)
- Loading and empty states

## API
- GET /api/inventory
- GET /api/inventory/[id]
- PATCH /api/inventory/[id]

## How to run
npm install
npm run dev

## Design Decisions
- Used API routes instead of server actions for clarity
- Data stored in JSON (in-memory simulation)

## Limitations
- No database (data resets on reload)

## Future Improvements
- Add database (PostgreSQL)
- Authentication
- Pagination
