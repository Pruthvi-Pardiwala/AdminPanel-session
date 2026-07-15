# Admin Panel (Merged)

This project combines:
- **Frontend** — views + public assets from `admin-dashboard-app` (Dasher Bootstrap 5 template, EJS)
- **Backend** — auth/session/controller logic from `AdminPanel-session` (Passport local strategy + express-session)

## Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Framework | Express 5 |
| Templating | EJS |
| Database | MongoDB + Mongoose |
| Auth | Passport (local strategy) + express-session, bcrypt for password hashing |
| File upload | Multer (disk storage) |
| Frontend | Bootstrap 5, Choices.js, Tabler Icons, Simplebar (Dasher template) |

## Setup

```bash
npm install
cp .env.example .env   # edit MONGODB_URI / SESSION_SECRET if needed
npm run dev             # nodemon, or `npm start` for plain node
```

The app listens on `http://localhost:3000` by default. Visit `/signup` to create
your first admin, then `/login`.

## Folder structure

```
app.js                        → entry point (session + passport wired in)
config/db.js                  → Mongoose connection
config/passport.js            → Passport local strategy (email + bcrypt)
config/auth.js                → checkAuth / checkLogin route guards
controller/adminController.js → route handler logic
models/adminModel.js          → schema + Multer config
routes/adminRoutes.js         → route table
views/                        → EJS templates (Dasher UI)
public/                       → static assets + uploaded avatars
```

## Notes on the merge

A few small adjustments were needed to make the two halves fit together:

- **Login route**: the frontend's login form now posts to `/login` (Passport's
  route) instead of the old `/loginUser`.
- **View-admin data**: the backend controller now renders `view-admin` with a
  local named `admins` (not `adminData`) to match what the Dasher view expects.
- **Model field types**: `dob` and `mobile` are kept as `String` (not `Date` /
  `Number`) so they round-trip cleanly through the `<input type="date">` /
  text fields in the frontend's add/edit forms.
- **Avatar path**: uploads are saved to `public/assets/images/avtar/admin`
  (singular), matching the folder that already exists in the frontend's
  public assets.
- **Edit-profile feature**: the session backend originally had an
  `/edit-profile` route + controller functions with no corresponding view in
  this frontend, so it was left out of the merge. Say the word if you'd like
  an edit-profile page added on top of the Dasher UI.

Everything else — signup/login/logout, add/edit/delete admin, avatar upload
with old-file cleanup, and the `checkAuth`/`checkLogin` guards — carries over
from the session backend as-is.
