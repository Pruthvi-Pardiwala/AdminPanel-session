# Admin Session

Node.js / Express / MongoDB admin management app — the **frontend** (EJS views +
Dasher Bootstrap 5 UI) from `admin-dashboard-app-main`, wired to the **backend**
(Passport + `express-session` auth, controllers, models, routes, config) from
`AdminPanel-session-main`.

## Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Framework | Express 5 |
| Templating | EJS |
| Database | MongoDB + Mongoose 9 |
| Auth | Passport (`passport-local`) + `express-session`, bcrypt-hashed passwords |
| File upload | Multer (disk storage) |
| Email | nodemailer (installed, not yet wired to a route) |
| Dev tool | nodemon |
| Frontend | Bootstrap 5, Choices.js, Tabler Icons, ApexCharts, Simplebar (Dasher template) |

## Screenshots

| Login | Dashboard |
|---|---|
| <img width="1920" height="970" alt="localhost_3000_login" src="https://github.com/user-attachments/assets/a2741c3c-099b-41de-9569-f85c902c94ac" /> | <img width="1913" height="1234" alt="localhost_3000_" src="https://github.com/user-attachments/assets/40166c16-e2dd-4b95-8117-169ed49d4e93" />
 |

| View Admins | Add Admin |
|---|---|
| <img width="1920" height="970" alt="localhost_3000_view-admin" src="https://github.com/user-attachments/assets/26c031c5-88d9-4a06-87de-30a8a03c9e62" /> | <img width="1913" height="1395" alt="localhost_3000_add-admin" src="https://github.com/user-attachments/assets/c5823ca7-3a89-4d23-8b99-c700580156e4" />
|

> Drop your screenshots into a `screenshots/` folder in the project root using
> the filenames above (or update the paths/rows to match whatever you save).

## Explanation Video

📹 **Watch the walkthrough:** (https://drive.google.com/drive/folders/1TFKzFH2R4l2Nrp_VC4FxGAbdgGKoTlpq?usp=drive_link)

<!-- Or, if embedding for a platform that renders it (e.g. a GitHub README doesn't
     auto-embed video, but this pattern works well for a report/PDF/Notion/etc.):

[![Watch the video](./screenshots/video-thumbnail.png)](https://your-video-link.com)

-->

A short video covering:
- Project overview and tech stack
- Signup / login flow
- Adding, editing, and deleting an admin
- Code walkthrough (routes → controller → model → view)

## Setup

```bash
npm install
# MongoDB connection string is set in config/db.js (defaults to
# mongodb://localhost:27017/admin-session) — edit it if your DB lives elsewhere.
npm run dev      # nodemon, or `npm start` for plain node
```

The app listens on `http://localhost:8080`. Visit `/signup` to create your first
admin, then `/login`.

## Folder structure

```
app.js                        → entry point (express-session + Passport wiring)
config/db.js                  → Mongoose connection
config/passport.js            → passport-local strategy, serialize/deserialize
config/auth.js                → checkAuth / checkLogin middleware
controller/adminController.js → all route handler logic
models/adminModel.js          → schema + Multer config
routes/adminRoutes.js         → route table
views/                        → EJS templates (Dasher UI)
public/                       → static assets + uploaded avatars
```

## Routes

| Method | Path | Auth | Notes |
|---|---|---|---|
| GET | /signup | redirects away if already logged in | |
| POST | /register | – | hashes password, creates Admin |
| GET | /login | redirects away if already logged in | |
| POST | /login | – | `passport.authenticate('local')` |
| GET | / | ✓ | dashboard |
| GET/POST | /add-admin | ✓ | create form / handler |
| GET | /view-admin | ✓ | list all admins |
| GET | /edit-admin/:id | ✓ | edit form |
| POST | /update-admin/:id | ✓ | password excluded from update |
| GET | /delete-admin/:id | ✓ | deletes doc + avatar file |
| GET | /logout | ✓ | destroys session |
| GET | /edit-profile | ✓ | backend route exists, see note below |
| POST | /update-profile | ✓ | backend route exists, see note below |

