# MedShare — Frontend

React + Vite frontend for the medicine donation/redistribution backend (Express + Prisma).

## Stack

- **React 18** + **Vite** — app shell & dev server
- **React Router v6** — routing, role-based protected routes
- **Axios** — API client with token injection + centralized error handling
- **Tailwind CSS** — styling (custom design tokens in `tailwind.config.js`)
- **react-hot-toast** — success/error toasts
- **lucide-react** — icons
- **clsx** — conditional classNames

## Setup

```bash
npm install
cp .env.example .env   # adjust VITE_API_URL if your backend isn't on localhost:1234
npm run dev
```

The app expects the backend to be running at the URL in `VITE_API_URL` (defaults to
`http://localhost:1234/api`). Make sure CORS on the backend allows your dev origin
(`http://localhost:5173` by default).

## Structure

```
src/
  api/            axios instance + one file per backend resource (auth, admin, donation, stock, request, report)
  context/        AuthContext (stores user + token in localStorage)
  routes/         ProtectedRoute (role-gated routing)
  components/     UI building blocks, grouped by feature
  pages/          full pages composed from components, one per route
```

## Roles & routes

| Role     | Route            | What it does                                      |
|----------|------------------|----------------------------------------------------|
| Public   | `/login`         | Sign in                                             |
| Public   | `/register`      | Register as DONOR or HOSPITAL                       |
| DONOR    | `/donor`         | Submit a donation, view donation history            |
| HOSPITAL | `/hospital`      | Submit a request, view request + allocation history |
| ADMIN    | `/admin`         | Dashboard overview + run the matching engine         |
| ADMIN    | `/admin/users`   | List users, approve pending accounts, create admins  |
| ADMIN    | `/admin/stock`   | Browse stock with filters + pagination               |
| ADMIN    | `/admin/reports` | Request summary + paginated allocation logs          |

## Notes / assumptions

- The register endpoint doesn't return a token, so after registering the user is sent to
  `/login` to sign in.
- Zod validation errors from the backend are expected as `{ message, errors: [...] }`;
  `src/api/axiosClient.js` normalizes any shape into a single readable message. If your
  `errorHandler` middleware returns a different shape, adjust `normalizeError()` there.
- A 401 response anywhere clears the stored session and redirects to `/login`.
