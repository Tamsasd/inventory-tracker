# Inventory Tracker

> A full-stack inventory management web application built with Next.js, PostgreSQL, and Prisma, following a CQRS-inspired architecture.
> *This project was originally developed for the Web Development course at the University of Debrecen (2026/27).*

## Features

- **Dashboard & Low-Stock Alerts:** Overview of total categories, items, and automatic warnings for items whose quantity is at or below their minimum threshold.
- **Categories & Items CRUD:** Full create, read, update, and delete functionality for both entities (1:N relationship) with unique name constraints and deletion protection for non-empty categories.
- **Quick Stock Adjustments:** Instant `+` / `-` quantity controls using optimistic UI updates and debounced database writes, paired with an unsaved tab indicator (`*`) and live save status.
- **JWT Authentication:** Route protection via middleware using HTTP-only JWT cookies and pre-seeded user accounts.
- **Error Handling & Feedback:** Custom flat dark UI with animated toast-style feedback badges, loading states, and dedicated fallback screens for database connection or unexpected runtime errors.

## Tech Stack

- **Language:** TypeScript
- **Framework:** Next.js (App Router, Server Actions)
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Styling:** Tailwind CSS
- **Authentication:** JWT (jose)
- **Containerization:** Docker & Docker Compose

## How to Run

1. Clone this repository.
2. Open a terminal and navigate to the project's root directory.
3. Build and start the PostgreSQL database and Next.js application containers:
   ```bash
   docker compose up --build -V
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.
5. Log in using the default credentials:
   - Username: `admin`
   - Password: `admin`

To stop the containers:
```bash
docker compose down
```

## Acknowledgments

- Monocraft font by IdreesInc: [link](https://github.com/IdreesInc/Monocraft)