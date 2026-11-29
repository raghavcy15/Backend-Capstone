# RecipeHub – Recipe Sharing and Meal Planner

A full-stack MERN application for sharing recipes, saving favourites, reviewing recipes, and planning weekly meals.

## Requirements
- Node.js 20.19+ (Node.js 24 is supported)
- MongoDB local instance or MongoDB Atlas
- npm

## Setup

### 1. Backend
```bash
cd backend
The ZIP includes a preconfigured `backend/.env` for local development. If it is missing, copy `.env.example` to `.env`.
npm install
npm run seed:admin
npm run dev
```
The included `.env` has a local MongoDB URI and a generated JWT signing secret. Keep `.env` private and do not commit it.

Optional: seed an admin account:
```bash
npm run seed:admin
```
The included `.env` contains a generated local admin password; see `LOCAL-SETUP.txt`.

Backend runs at `http://localhost:5000`.

### 2. Frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## Main features
- Register, login, profile and role-based authorization
- Create, read, update and delete recipes
- Search by recipe name, ingredient, or category with pagination
- Recipe ratings and comments; average rating is calculated using MongoDB aggregation
- Favourite recipes
- Weekly meal planner
- Report recipes and admin moderation

## API overview
- `/api/auth` – register, login, current user, profile
- `/api/recipes` – recipe CRUD, search, pagination, report
- `/api/comments` – create and list comments
- `/api/favourites` – list, add and remove favourites
- `/api/meal-plans` – weekly meal plans
- `/api/admin` – admin moderation

## Notes
- Images are stored as image URLs; use publicly accessible image URLs.
- The backend validates input and checks ownership before recipe edits/deletes.
- Never commit `.env`. The example file contains placeholders only.
- For production, configure HTTPS, stricter rate limiting, email verification, image upload storage, and a managed database.


## Sample recipes and images
Run `npm run seed:recipes` from `backend/` after the admin account exists. This creates or refreshes eight sample recipes with ingredient quantities, ordered cooking steps, categories and Unsplash image URLs. Re-running the command updates these sample records instead of duplicating them. Recipe images have a built-in placeholder if an image URL cannot load.
