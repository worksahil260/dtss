# Backend — Phase 2

**API-driven content, so the admin panel can actually change what the website shows.**

Built and tested. **47/47 smoke tests pass** against MySQL/MariaDB.

---

## 1. The decision this phase rests on

We chose **Option A: the public site fetches from the API at runtime.**

Why, briefly — the full reasoning was in the discussion, but it comes down to the
deploy pipeline. Option B (regenerate config files and rebuild) ends every content
edit with: build → zip → cPanel File Manager → extract → purge Cloudflare. We spent
most of a session on that loop going wrong with a developer driving. Handing it to
whoever updates a job posting would mean the admin panel becomes a form nobody ever
publishes from.

The site is already a client-rendered SPA, so no SEO is lost by moving content from a
JS bundle into an API response.

**Consequence for the frontend:** pages that currently read from `src/config/*.js` will
fetch instead. Keep the config files as a **build-time fallback** — if the API is
unreachable, render the baked-in content. A backend outage then degrades rather than
breaks, and it gives you a safe page-by-page rollout.

---

## 2. What moved into the database — and what did not

### Moved (8 tables)

| Table | Replaces | Why |
|---|---|---|
| `blog_posts` | `resources-data.js` → `blogs` | Marketing writes these; a deploy to publish one is absurd |
| `case_studies` | `resources-data.js` → `caseStudies` | New one whenever a client signs off |
| `job_openings` | `careers-data.js` → `vacancies.items` | Roles open and close constantly |
| `gallery_albums` + `gallery_images` | `media-data.js` → `galleryYears` | Photos added after every event |
| `sampark_issues` | `media-data.js` → `samparkIssues` | Quarterly, forever |
| `document_groups` + `documents` | `ifm-data.js` compliance library | ~60 PDFs, grows every financial year **by law** |

### Deliberately NOT moved

The **IFM, service and industry page bodies** stay in code.

Those block structures — `overview`, `care`, `pillars`, `models`, `features` — are
expressive precisely *because* they are typed JavaScript. Turning them into generic
tables plus a JSON bag means the admin UI has to re-implement an editor for every
block type. That content changes maybe twice a year. Large effort, small payoff.

---

## 3. Shared conventions

Every content table gets the same columns, defined once in
`src/utils/migration-columns.js`:

| Group | Columns | Why |
|---|---|---|
| **publishing** | `status`, `published_at`, `sort_order` | draft / published / archived |
| **authorship** | `created_by`, `updated_by` | FK → users, **SET NULL** — a post must not vanish when its author leaves |
| **timestamps** | `created_at`, `updated_at`, `deleted_at` | soft delete |
| **seo** | `meta_title`, `meta_description` | nullable; falls back to title/excerpt |
| **asset** | `*_file_id` + `*_image_url` | see below |

### Why `published_at` is separate from `created_at`

A post written in January and published in March should list under March. Public lists
order by `published_at`, never `created_at`.

Publishing stamps `published_at` only the **first** time. Re-publishing after an edit
does not jump the post back to the top.

### Why two columns for every image/PDF

```
cover_file_id   → uploaded through the admin panel (FK into `files`)
cover_image_url → an absolute URL (how all existing content is stored, on dtss.in)
```

Existing content migrates as `image_url` with nothing uploaded; new content uses
`file_id`. The model resolves whichever is set into one field (`coverImage`, `image`,
`pdf`, `href`) so the frontend never sees the distinction.

Collapsing them into one string column would mean deleting a file silently leaves a
dead link with nothing able to detect it.

### Why soft delete

Content deletion in an admin panel is almost always a mistake someone wants undone.
One nullable column now; painful to retrofit across 22 tables later.

- `DELETE /admin/:id` → sets `deleted_at`
- `PATCH /admin/:id/restore` → brings it back

---

## 4. Three bugs found while building — worth reading

These are the kind that pass a quick manual check and fail in production weeks later.

### 4.1 A frozen date inside a Sequelize scope

```js
scopes: {
  published: { where: { status: 'published', publishedAt: { [Op.lte]: new Date() } } }
}
```

Looks right. It is not. **A scope object is built once when the module loads**, so
`new Date()` freezes at server start. Every item published afterwards stays invisible
until a restart — and a nightly restart would hide the bug by appearing to fix it.

Ten tests failed on this. The fix was to delete the scope and build the clause fresh
per query in `ContentRepository.publishedWhere()`, which subclasses override
(`JobOpeningRepo` adds the closing-date rule).

### 4.2 Custom `toJSON` is skipped on nested includes

Sequelize serialises includes with `get({ plain: true })`, which does **not** call a
child model's `toJSON`. So a document nested inside its group came back with no `href`,
and a gallery image inside an album with no `image`.

Fixed by exposing those as **VIRTUAL attributes with getters** instead, which survive
that path. The dependency array matters:

```js
type: DataTypes.VIRTUAL(DataTypes.STRING, ['coverFileId', 'coverImageUrl'])
```

Without it, Sequelize does not know the getter needs those columns and can omit them
from a narrowed SELECT.

### 4.3 MariaDB returns JSON columns as strings

This is the MySQL caveat flagged when the database was chosen, actually biting.
MariaDB 10.4 has no native JSON type — its `JSON` is `LONGTEXT` with a validity check —
so Sequelize writes objects correctly and reads them back as **strings**. On PostgreSQL
and MySQL 5.7+ they parse automatically, which is exactly why this is easy to miss
until it reaches a MariaDB box.

A `jsonField()` getter in `_content-mixin.js` normalises it, so services and the
frontend always receive a real array regardless of driver.

### Also worth knowing: MySQL `DATETIME` has no fractional seconds

`10:33:02.542` stores as `10:33:02.000`. Harmless here — truncation makes content
appear marginally *earlier*, never later — but it means two items published in the same
second tie in ordering, and exact timestamp comparisons in tests need second
granularity.

---

## 5. Architecture: three shared base layers

Six content types × six layers would be ~36 near-identical files. Instead:

```
CrudRepository          create / get / update / destroy / findPaginated / count
  └─ ContentRepository  + published lists, slug lookup, publish/unpublish, restore
       └─ BlogPostRepo  + only what is genuinely blog-specific (tags, related posts)
```

Same for services (`ContentService`) and controllers (`_content-controller.js`
factory), and routes (`_content-routes.js` builder).

**Why:** the "published AND published_at <= now" filter copy-pasted into six
repositories means the seventh gets it subtly wrong. `BlogPostRepo` is 25 lines.

### Route ordering — a real trap

The builder registers `/admin/*` first, then `GET /`, then `GET /:slug` **last**.
Express matches in registration order, so anything mounted after the builder is
swallowed by `/:slug`.

I hit this with `/job-openings/open-positions`, which 404'd as "Job opening not found".
Specific routes are now registered on a wrapper router **before** `router.use("/",
buildContentRoutes(...))`.

---

## 6. API endpoints

Base: `http://localhost:3000/dtss/api/v1`

### Public — no auth, published content only

| Method | Path | Notes |
|---|---|---|
| GET | `/blogs` | paginated + `tags` facet |
| GET | `/blogs/:slug` | post + `related` posts |
| GET | `/case-studies` | paginated + `sectors` facet |
| GET | `/case-studies/:slug` | |
| GET | `/job-openings` | closed roles excluded automatically |
| GET | `/job-openings/open-positions` | feeds the resume form dropdown |
| GET | `/gallery` | albums with their images + `years` facet |
| GET | `/gallery/:slug` | |
| GET | `/sampark` | + `years` facet |
| GET | `/documents/all` | whole compliance library, keyed by category |
| GET | `/documents/category/:category` | `csr` \| `annual_reports` \| `client_statutory` \| `policies` |
| GET | `/files/:id/raw` | **images and documents only** — see below |

### Admin — authenticated

Every content type has the identical set:

```
GET    /{type}/admin                 includes drafts and archived
POST   /{type}/admin                 create
GET    /{type}/admin/:id
PATCH  /{type}/admin/:id
PATCH  /{type}/admin/:id/publish
PATCH  /{type}/admin/:id/unpublish
PATCH  /{type}/admin/:id/restore     admin only
DELETE /{type}/admin/:id             admin only, soft delete
```

Plus the nested ones:

| Method | Path |
|---|---|
| GET/POST | `/gallery/admin/:id/images` (POST is multipart) |
| PATCH | `/gallery/admin/:id/images/reorder` |
| PATCH/DELETE | `/gallery/admin/images/:imageId` |
| GET/POST | `/documents/admin/:id/documents` (POST is multipart) |
| DELETE | `/documents/admin/documents/:documentId` |

**Roles:** `editor` may create and update content. `admin` may delete and restore.
`super_admin` passes everything.

### The public file endpoint, and why it is safe

`GET /files/:id/raw` serves **only** files whose `purpose` is `image` or `document`.
A resume has purpose `resume` and is refused with 403, even if someone guesses its id.
That single check is the whole boundary between public content assets and private
applicant data, so it lives in one place (`file-controller.js`).

Resumes remain at `GET /files/:id/download`, behind `authenticate`.

---

## 7. Upload limits

| Kind | Types | Max |
|---|---|---|
| resume | PDF, DOC, DOCX | 5 MB |
| image | JPEG, PNG, WebP, GIF, SVG | 5 MB |
| document | PDF, DOC(X), XLS(X), ZIP | **25 MB** |

Documents get a larger cap because an annual report PDF easily exceeds 5 MB.
All three are allow-lists — a block-list of "dangerous" types is always incomplete.

---

## 8. What was seeded

`npx sequelize db:seed:all` migrates existing frontend content into the database,
published, pointing at the current dtss.in URLs. Idempotent — re-running skips rows
that already exist.

| Table | Rows |
|---|---|
| `job_openings` | 3 |
| `sampark_issues` | 1 |
| `document_groups` | 4 |
| `documents` | 8 |

**Not yet seeded:** blog posts and case studies. Their bodies are long and structured,
and I would rather you move them through the admin panel once it exists than have me
transcribe them into a seeder where a typo is invisible. The schema takes them as-is.

---

## 9. Running it

```bash
npx sequelize db:migrate     # 14 tables now
npx sequelize db:seed:all    # admin user + existing content
npm run dev
```

---

## 10. What to do next

### a) Wire the frontend — this is the payoff

Still outstanding from Phase 1, and now there is much more to connect.

**First, the API base URL.** `frontend/src/api/index.js` says:

```js
export const url = 'http://localhost:3000/api/v1'
```

The backend mounts at `/dtss/api`, so it must be:

```js
export const url = 'http://localhost:3000/dtss/api/v1'
```

**Then, in rough order of value:**

| Frontend | Endpoint |
|---|---|
| `contact-form.jsx` | `POST /enquiries` |
| `resume-upload.jsx` | `POST /applications` + `GET /job-openings/open-positions` |
| `download-block.jsx` | `POST /report-downloads` |
| `careers.jsx` vacancies | `GET /job-openings` |
| `blogs.jsx` / `blog.jsx` | `GET /blogs`, `GET /blogs/:slug` |
| `case-studies.jsx` / `case-study.jsx` | `GET /case-studies` |
| `gallery.jsx` | `GET /gallery` |
| `sampark.jsx` | `GET /sampark` |
| compliance block on `/ifm/compliance` | `GET /documents/all` |

Keep the existing `config/*.js` as the fallback when a fetch fails.

### b) Build the admin panel

The API is complete for it. Screens needed:

1. Login → dashboard (`GET /dashboard/summary`)
2. Enquiries inbox, applications (with CV download), report-download leads
3. Content CRUD — the same table + form shape six times, since every content type has
   an identical endpoint set
4. Users (admin only)

### c) Deploy the backend

You confirmed the hosting plan supports Node. Before it goes up:

- change the seeded password (`admin@dtss.in / Admin@12345`)
- generate fresh `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET`
- set `NODE_ENV=production` — this is what flips the refresh cookie to `secure` and
  `sameSite: none`
- set `CLIENT_URL` to the real frontend origin, or CORS will block the cookie
- point `UPLOAD_DIR` somewhere outside the web root, and back it up

### d) Still deferred

- **Email notifications** — you said later. `TODO` marked in `enquiry-service.js`
- **Expired token cleanup** — `refreshTokenRepo.deleteExpired()` exists, nothing calls
  it. A nightly cron
- **Audit log** — who changed what
- **Phase 3** — offices, testimonials, site settings. Page bodies stay in code
