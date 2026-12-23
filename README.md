# Project name (edit me)

953261 × 953202 Joint Project · Semester 2/2569

- **Team:** T__ (team number from your lecturer, e.g., T03)
- **Sprint board:** paste your GitHub Project link here

## Team

| Student ID | Name | 953202 Section (701 / 702) | GitHub | Module (owner) |
|---|---|---|---|---|
| | | | | Module A: |
| | | | | Module B: |
| | | | | Module C: |

## Run the app

```bash
npm install
npm run dev
```

Open http://localhost:3000. `npm run dev` restarts the app every time you save a file. Use `npm start` to run it without restarting.

## Project structure

| Folder / file | What goes there | Who edits it |
|---|---|---|
| `src/models/` | the shape of your data | each member: own module only |
| `src/services/` | logic for finding, adding, updating and deleting data | each member: own module only |
| `src/controllers/` | handles a request and renders a view | each member: own module only |
| `src/routes/` | which URL calls which controller | each member: own module file |
| `views/<module>/` | the EJS pages of a module | each member: own module only |
| `src/app.js`, `src/routes/index.js`, `views/partials/`, `public/css/`, `package.json` | shared files | claim in team chat first |

The `examples` module shows the pattern. Copy it for your own module, then delete it before Milestone 1.

## Git rules (no branches)

1. **Pull before coding:** `git pull`
2. **Edit only your own module's files.** Claim shared files in team chat before editing.
3. **Commit small, push often,** with clear messages, e.g., `Events: create form`.
4. **Finished a story and a teammate has tested it?** Add `Closes #` and the issue number to the commit message, e.g., `Events: list page Closes #3`. Its card moves to Done. For work in progress, write `#3` without `Closes`. This links the commit to the card without closing it.
5. **Before pushing:** `git pull` → run the app → check it works → `git push`. Never push code that breaks `main`.
6. **Conflict in someone else's file?** Stop and ask its owner.

## Retrospective

Issues → New issue → **Sprint retrospective**. One issue per sprint; every member adds a comment.
