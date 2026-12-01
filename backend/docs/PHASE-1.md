# Backend — Phase 1

**Auth + capturing the forms that are currently dead.**

Everything here is built and tested. 32/32 smoke tests pass against MySQL.

---

## 1. Why Phase 1 is this and nothing else

Three forms exist on the website today. All three only call `setState()` and show a
thank-you message — **nothing is saved anywhere**:

| Form | Where | What happens today |
|---|---|---|
| Contact | homepage + `/contact` | lost |
| Resume upload | `/careers/apply` | lost |
| ESG report | `/ifm/esg` | lost |

So Phase 1 does two things and stops:

1. **Capture those three forms** into the database.
2. **Let an admin log in and read them.**

No content management yet — the website's text still comes from `src/config/*.js` in
the frontend. That is Phase 2, and it needs a decision from you first (see the end of
this document).

---

## 2. The flow every module follows

Your README already describes it. Every feature in Phase 1 is built this way, in this
order:

```
migration  →  model  →  repository  →  service  →  controller  →  route
```

| Layer | Owns | Must NOT do |
|---|---|---|
| **migration** | the real table: types, NOT NULL, defaults, indexes, foreign keys | — |
| **model** | the JS view of that table: associations, hooks, scopes | run queries |
| **repository** | queries only — `WHERE`, `JOIN`, pagination | business rules |
| **service** | the rules; throws `AppError` | touch `req` / `res` |
| **controller** | reads `req`, returns `ApiRes` | business logic |
| **route** | path + middleware chain | any logic at all |

**Rule of thumb:** if you find yourself writing an `if` in a route file, it belongs in
a service. If you write SQL in a service, it belongs in a repository.

### Walking one request through all six layers

`POST /enquiries` — a visitor submits the contact form:

```
1. route        enquiry-routes.js
                validate(createEnquirySchema) runs first → bad input dies here,
                never touching the database

2. controller   enquiry-controller.js
                pulls req.body, req.ip, req.headers['user-agent']
                calls the service, wraps the result in ApiRes

3. service      enquiry-service.js
                strips < > from the text, defaults status to 'new'
                (later: emails the sales inbox)

4. repository   contact-enquiry-repo.js
                extends CrudRepository → .create() inherited, nothing written

5. model        contact-enquiry.js
                lowercases the email, validates the shape

6. database     INSERT INTO contact_enquiries ...
```

---

## 3. Naming convention (important)

Set once in `src/config/db-config.js` via `define.underscored: true`:

| | Database | JavaScript |
|---|---|---|
| table | `contact_enquiries` | `ContactEnquiry` |
| column | `created_at`, `user_id` | `createdAt`, `userId` |

**Every migration must use lowercase plural tables and snake_case columns.** The
template's original sample migration did not, and the model could not find its own
table (`Table 'dtss.samples' doesn't exist`). It is fixed and now serves as the
reference example.

---

## 4. The six schemas

### 4.1 `users`

**Why:** everyone who logs into the admin panel. The public website has no accounts —
visitors only submit forms — so this table is **staff only**.

| Column | Type | Why it exists |
|---|---|---|
| `id` | INT PK AI | |
| `name` | VARCHAR(120) | shown in the panel |
| `email` | VARCHAR(**191**) UNIQUE | the login identifier |
| `password_hash` | VARCHAR(100) | the bcrypt hash, never the password |
| `role` | ENUM(`super_admin`,`admin`,`editor`) | what they may do |
| `is_active` | BOOLEAN | revoke access without deleting the row |
| `last_login_at` | DATETIME | "who has not logged in for 3 months" |
| `created_at` / `updated_at` | DATETIME | |

**Why 191 and not 255?** utf8mb4 stores 4 bytes per character and MySQL's index key
limit is 767 bytes. `191 × 4 = 764`. A UNIQUE index on `VARCHAR(255)` would fail to
create on this MariaDB.

**Why an enum rather than a `roles` table?** A separate table earns its place when one
user can hold several roles at once, or when roles are created at runtime. Neither is
true here. Three fixed roles in a column is simpler and faster, and can be migrated to
a join table later if that changes.

**Why `is_active` instead of deleting?** Deleting a user orphans every enquiry they
were assigned. Deactivating keeps the history and still blocks the login.

### 4.2 `refresh_tokens`

**Why:** this is the table people usually skip, and it is the one that makes "log out"
actually work.

The access token is a plain JWT — it verifies by signature alone, needs no storage, and
expires in 15 minutes. Fine.

The refresh token lives for 7 days, and **a JWT cannot be cancelled once issued**.
Without a row to mark as revoked, "log out" would only delete the cookie on that one
browser; a stolen token would stay valid for the full week. This table is what makes
logout, "log out of all devices", and automatic revocation on password change possible.

| Column | Type | Why |
|---|---|---|
| `user_id` | INT FK → users **CASCADE** | delete the user, sessions go too |
| `token_hash` | CHAR(64) UNIQUE | **SHA-256 of the token, not the token** |
| `expires_at` | DATETIME | |
| `revoked_at` | DATETIME NULL | a value here = dead token |
| `user_agent`, `ip` | | for an "active sessions" screen |

**Why store a hash?** If the database leaks, the hashes cannot be replayed as logins.

**Why SHA-256 and not bcrypt?** bcrypt is deliberately slow, which is right for
passwords (short, guessable, needs to resist brute force). A refresh token is already
128+ random characters — there is nothing to brute force. We need a fast indexed
equality lookup on every refresh, so SHA-256 is correct here.

### 4.3 `files`

**Why its own table** instead of a `resume_path` column on `job_applications`:

1. `purpose` lets the same upload mechanism serve resumes now, and gallery images,
   compliance PDFs and Sampark issues in Phase 2 — with no new upload code.
2. **Privacy.** Files are *not* served as static assets. They are read through
   `GET /files/:id/download`, which is behind `authenticate`. A CV sitting at a
   guessable public URL would be a data-protection problem.

| Column | Why |
|---|---|
| `original_name` | what the visitor called it — used as the download filename |
| `stored_name` UNIQUE | what we called it: random. Two people uploading `resume.pdf` must not collide, and nobody should be able to guess a path |
| `mime_type`, `size_bytes` | shown in the panel, used for validation |
| `storage_path` | **relative** to the uploads root, so moving the folder (or switching to S3) does not invalidate every row |
| `purpose` | ENUM(`resume`,`document`,`image`,`other`) |
| `uploaded_by` | FK → users, **SET NULL**. Keep the file if the uploader is deleted |

Files go to disk under `UPLOAD_DIR`, **not** into the database. Blobs bloat every
backup and make the table slow to query.

### 4.4 `contact_enquiries`

**Why:** the contact form. Columns mirror `contactSection.form.fields` in the
frontend's `src/config/home-data.js` exactly, so nothing a visitor types is dropped.

Three groups of columns:

```
what the visitor typed   name, email, phone, company, sector, city, message
context we capture       source_page, ip, user_agent
how the team works it    status, assigned_to, admin_notes
```

**Why `sector` is free text, not an enum:** the sector dropdown on the site will
change. A schema migration every time marketing edits a list is not worth it.

**Why `source_page`:** tells you whether the ESG page or the homepage actually
generates enquiries.

**Why `status` and `assigned_to`:** without them the admin panel is a dead list and
nobody knows which enquiries have been dealt with. `spam` is in the enum so junk can be
filed without deleting evidence.

**Index:** `(status, created_at)` — a composite index serving the exact query the admin
list makes ("newest first, filtered by status").

### 4.5 `job_applications`

**Why:** the resume form at `/careers/apply`.

| Column | Note |
|---|---|
| `position` | **free text, not a foreign key** |
| `resume_file_id` | FK → files, **NULLABLE** |
| `status` | ENUM(`new`,`shortlisted`,`interviewing`,`rejected`,`hired`) |

**Why `position` is not a FK:** `job_openings` does not exist until Phase 2. The column
is sized to take an opening title as-is; Phase 2 adds a nullable `job_opening_id`
beside it, so old rows keep working and new ones link properly.

**Why the CV is nullable:** if the upload fails we still capture the applicant. A lead
with no attachment beats no lead — HR can ask for the CV by email.

### 4.6 `report_downloads`

**Why:** the gated ESG form on `/ifm/esg`. The revised content deck specifies exactly
three fields — Name, Contact Number, Work Email — so there are exactly three columns.
Nothing invented.

**Why not reuse `contact_enquiries`?** Different intent, different follow-up. These are
content-marketing leads (someone wants a PDF), not sales enquiries (someone wants a
quote). Mixing them would corrupt the enquiry pipeline's status counts.

**Why every submission is recorded, including repeats:** a second download from the
same person is a real signal — renewed interest, a forwarded link. De-duplicating would
hide it.

### Relationships

```
users ──1:N──> refresh_tokens        (CASCADE — delete user, sessions go)
users ──1:N──> contact_enquiries     (SET NULL — enquiry survives, loses assignee)
users ──1:N──> files                 (SET NULL — file survives its uploader)
files ──1:1──> job_applications      (SET NULL — application survives a deleted CV)
report_downloads                     (standalone)
```

**Why the different delete rules?** CASCADE where the child is meaningless without the
parent (a session with no user). SET NULL where the child has value on its own (an
enquiry is still a lead even if the person who owned it left).

---

## 5. Auth design

### Two tokens, different jobs

| | Access token | Refresh token |
|---|---|---|
| lifetime | 15 minutes | 7 days |
| sent as | JSON body → `Authorization: Bearer` | **httpOnly cookie** |
| stored | frontend memory | hashed in `refresh_tokens` |
| revocable | no (too short to matter) | **yes** |

**Why httpOnly for the refresh token?** JavaScript cannot read it, so an XSS bug cannot
steal a 7-day session. The access token is exposed to JS by necessity, but it dies in
15 minutes.

**This shape is already fixed by your frontend.** `src/store/auth/index.js` reads
`response.data.data.accessToken` and POSTs to `/auth/refresh` with
`withCredentials: true` and no body. The backend matches it exactly — do not reshape
the login response without changing the frontend.

### Rotation

Every refresh **burns the old token** and issues a new pair. If a token is stolen and
used, the real user's next refresh fails — the theft surfaces instead of going
unnoticed for a week.

> **Bug found and fixed during the build:** signing two refresh tokens for the same user
> within the same second produced a *byte-identical JWT* — identical header, payload and
> signature. Its SHA-256 then collided with the row rotation had just revoked, and the
> UNIQUE index rejected the insert with a 500. Fixed by adding a random `jti` to every
> refresh token payload.

### Roles

```
super_admin  everything, and bypasses every authorize() check
admin        enquiries, applications, users, deletes
editor       read and update enquiries/applications — no deletes, no user management
```

`super_admin` bypassing all checks means adding a new role can never accidentally leave
nobody able to administer the system.

**Guard rails in `user-service.js`** — business rules, which is why they are not in Joi
or the model:

- you cannot change your own role
- you cannot deactivate or delete your own account
- **the last active super_admin cannot be removed** — one careless edit would otherwise
  lock everyone out
- deactivating a user revokes their sessions immediately, rather than when their token
  happens to expire

---

## 6. Middleware

`src/middlewares/` was empty. It now has five:

| Middleware | Job | Key detail |
|---|---|---|
| `authenticate` | proves **who** | returns **401 only** — the frontend's axios interceptor watches for 401 to trigger a refresh. Also re-checks the user row, so deactivation takes effect immediately |
| `authorize(...roles)` | proves **what they may do** | returns **403, not 401** — 401 would make the frontend refresh a perfectly good token in a loop |
| `validate(schema, where)` | rejects bad input before a controller sees it | `stripUnknown: true` — this is what stops a caller POSTing `{ role: "super_admin" }` to a signup endpoint |
| `notFound` | unknown routes → JSON 404 | without it, express returns an HTML page and axios chokes |
| `upload` | multer for resumes | allow-list of PDF/DOC/DOCX, 5 MB cap, random filenames |

**Chain order is always:**

```
rate limiter → validate → authenticate → authorize → controller
```

Validation before authentication means a malformed request is rejected cheaply, without
a database lookup.

**One exception** — file uploads reverse it:

```js
upload.single("resume") → validate(schema) → controller
```

A `multipart/form-data` body is an empty object until multer has parsed it, so
validating first would reject every submission as missing its fields.

---

## 7. API endpoints

Base URL: `http://localhost:3000/dtss/api/v1` (the prefix comes from `API_PREFIX`).

### Public — no auth

| Method | Path | Purpose |
|---|---|---|
| POST | `/auth/login` | rate limited: 5/min |
| POST | `/auth/refresh` | reads the cookie |
| POST | `/auth/logout` | |
| POST | `/enquiries` | contact form |
| POST | `/applications` | resume form (multipart) |
| POST | `/report-downloads` | ESG gate → returns the download URL |

### Authenticated

| Method | Path | Role |
|---|---|---|
| GET | `/auth/me` | any |
| POST | `/auth/logout-all` | any |
| PATCH | `/auth/change-password` | any |
| GET | `/dashboard/summary` | admin, editor |

### Admin

| Method | Path | Role |
|---|---|---|
| GET | `/enquiries/admin` | admin, editor |
| GET | `/enquiries/admin/:id` | admin, editor |
| PATCH | `/enquiries/admin/:id` | admin, editor |
| DELETE | `/enquiries/admin/:id` | admin |
| GET | `/enquiries/admin/stats` | admin |
| GET | `/applications/admin` | admin, editor |
| PATCH | `/applications/admin/:id` | admin, editor |
| DELETE | `/applications/admin/:id` | admin |
| GET | `/report-downloads/admin` | admin, editor |
| GET | `/files/:id/download` | admin, editor |
| DELETE | `/files/:id` | admin |
| GET/POST | `/users` | admin |
| PATCH | `/users/:id` | admin |
| PATCH | `/users/:id/password` | super_admin |
| DELETE | `/users/:id` | super_admin |

### Response shape — every endpoint, success or failure

```json
{ "status": 200, "success": true, "message": "...", "data": { } }
```

Lists add pagination inside `data`:

```json
{ "currentPage": 1, "totalPages": 3, "totalCount": 47, "data": [ ] }
```

`limit` is clamped to 100, so `?limit=100000` cannot be used to pull the whole table.

---

## 8. Files added or changed

```
src/
  config/
    db-config.js          NEW  credentials from .env, shared with sequelize-cli
    server-config.js      MOD  + API_PREFIX
  migrations/             NEW  6 tables
  models/                 NEW  6 models + index rewired
  repositories/           NEW  6 repos; crud-repo gained findPaginated/findOne/count
  services/               NEW  6 services
  controllers/            NEW  7 controllers
  routes/v1/              NEW  7 route files
  middlewares/            NEW  5 (was empty)
  validations/            NEW  5 Joi schema files
  utils/jwt.js            NEW  token signing, hashing, cookie options
  seeders/                NEW  first super_admin
  db/index.js             MOD  verifies the one shared connection
  index.js                MOD  cookie-parser, trust proxy, 404, graceful shutdown
```

---

## 9. Running it

```bash
npm install
npx sequelize db:migrate     # creates the 6 tables
npx sequelize db:seed:all    # creates the first super_admin
npm run dev
```

Login (change this password immediately):

```
admin@dtss.in / Admin@12345
```

Config lives in `.env`. `.env.example` documents every key.

---

## 10. What to do right now

### a) Change the seeded password

`Admin@12345` is in `.env` on this machine. Change it before anything is deployed.

### b) Point the frontend at the API

`frontend/src/api/index.js` currently says:

```js
export const url = 'http://localhost:3000/api/v1'
```

The backend is mounted at **`/dtss/api`**, so this must become:

```js
export const url = 'http://localhost:3000/dtss/api/v1'
```

Then the three dead forms can be wired to real endpoints:

| Component | Endpoint |
|---|---|
| `components/home/contact-form.jsx` | `POST /enquiries` |
| `pages/resume-upload.jsx` | `POST /applications` (multipart) |
| `components/blocks/download-block.jsx` | `POST /report-downloads` |

### c) Decide: email notifications

Right now an enquiry lands in the database and nothing tells anyone. There is a
`TODO` in `enquiry-service.js` marking the spot. Needs an SMTP account.

> When added, it must **not** be awaited in the response path — a slow mail server
> must never make a visitor's form hang.

### d) Then: the Phase 2 question

Phase 2 moves content (blogs, case studies, job openings, the compliance document
library) into the database. Before it can be designed, you need to answer:

> **The public site currently reads content from `src/config/*.js` at build time. If
> the admin panel writes to the database, how does the site read it?**
>
> **A.** The site fetches from the API at runtime — admin saves, site updates
> instantly. Costs: loading states, content leaves the HTML.
>
> **B.** Admin writes to the database, and a publish step regenerates the config files
> and rebuilds. Site stays static and fast. Costs: publishing means a build + upload.

Phase 1 does not care — the forms POST either way. Phase 2 cannot start without it.

---

## 11. Known gaps in Phase 1

Deliberately out of scope, listed so they are not forgotten:

- **No email notifications** (see 10c)
- **No password reset by email** — only an admin-initiated reset
- **No expired-token cleanup job** — `refreshTokenRepo.deleteExpired()` exists but
  nothing calls it. A nightly cron is enough
- **No audit log** — who changed what. Planned for Phase 3
- **No automated test suite** — the 32-check smoke test is a script, not a test runner
- **Uploads are local disk** — fine for one server; S3 behind the same `fileService`
  interface if it is ever load balanced

---

## 12. MySQL-specific notes

You chose MySQL (right call if the backend goes on the same cPanel host as the site).
Two things that shaped the schema:

- **Index key length.** utf8mb4 is 4 bytes per character, so indexed string columns are
  capped at 191.
- **No JSONB.** MariaDB 10.4's `JSON` is `LONGTEXT` with a validity check — you cannot
  index inside it. Irrelevant for Phase 1; it will matter for Phase 3's
  `page_blocks.settings`, where Postgres would have been easier.

Databases: `dtss` and `dtss_test`, both `utf8mb4 / utf8mb4_unicode_ci`.
