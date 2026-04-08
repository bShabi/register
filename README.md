# Baby Shopping List Manager

A simple, clean web app for managing your baby shopping list — extracted from an Excel file and served as a local Node.js application.

## Quick Start

```bash
cd baby-shopping-app
npm install
npm start
```

Then open **http://localhost:3000** in your browser.

## Default Admin Credentials

| Field    | Value      |
|----------|------------|
| Username | `admin`    |
| Password | `baby2026` |

You can change these in the `.env` file.

## Project Structure

```
baby-shopping-app/
├── server/
│   └── index.js          # Express server with CRUD API + session auth
├── public/
│   ├── index.html         # Single-page frontend
│   ├── css/style.css      # All styles
│   └── js/app.js          # Frontend logic
├── data/
│   └── items.json         # Cleaned data (extracted from Excel)
├── .env                   # Config (port, admin credentials, session secret)
├── package.json
└── README.md
```

## API Endpoints

| Method | Endpoint               | Description              |
|--------|------------------------|--------------------------|
| POST   | `/api/login`           | Admin login              |
| POST   | `/api/logout`          | Logout                   |
| GET    | `/api/auth/status`     | Check auth status        |
| GET    | `/api/items`           | List items (filterable)  |
| GET    | `/api/categories`      | List categories          |
| POST   | `/api/items`           | Create item              |
| PUT    | `/api/items/:id`       | Update item              |
| PATCH  | `/api/items/:id/toggle`| Toggle purchased status  |
| DELETE | `/api/items/:id`       | Delete item              |

Query parameters for `GET /api/items`: `category`, `purchased`, `search`, `sort`.

## Data Source

The data was extracted from `InitialBaby.xlsx`, a Hebrew-language baby shopping list. The Excel file had one sheet with the following columns:

- **קטגוריה** (Category) → `category`
- **פריט** (Item) → `name`
- **דגם** (Model) → `model`
- **מאיפה** (Where from) → `whereFrom`
- **מחיר** (Price) → `price`
- **סטטוס** (Status) → `purchased` + `statusNote`
- **הערות** (Notes) → `notes`

A separate side-table for "Other Expenses" (דולה, room painting) was also extracted.

## Assumptions

1. Rows 52–53 (ביוגאיה, ליקצ'יק) had no explicit category — assigned to "Vitamins & Supplements" based on context (they followed ויטמין D).
2. Status values like "יעלה מביאה" (Yaela is bringing) were interpreted as purchased/handled.
3. Status values like "KSP" were treated as "where to buy" information rather than purchase status.
4. All items default to `priority: "normal"` since the original Excel had no priority column.
5. Hebrew notes were preserved as-is to keep the original meaning.

## Configuration

Edit `.env` to change:

```
PORT=3000
ADMIN_USERNAME=admin
ADMIN_PASSWORD=baby2026
SESSION_SECRET=baby-shopping-secret-key-change-in-production
```
