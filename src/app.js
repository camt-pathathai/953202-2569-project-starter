// src/app.js — SHARED FILE: claim it in team chat before editing.
import path from 'node:path';
import express from 'express';
import routes from './routes/index.js';

const app = express();
const PORT = process.env.PORT || 3000; // Render sets PORT for you (Milestone 3)

// View engine: EJS templates live in /views
app.set('view engine', 'ejs');
app.set('views', path.join(import.meta.dirname, '..', 'views')); // import.meta.dirname = this folder (src)

// Static files (CSS, images, client JS) live in /public
app.use(express.static(path.join(import.meta.dirname, '..', 'public')));

// Read form data (POST) — you will use this from 28 Jan (CRUD + forms)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// All routes are registered in src/routes/index.js
app.use('/', routes);

// 404 page — keep this after all routes
app.use((req, res) => {
  res.status(404).render('404', { title: 'Page not found' });
});

app.listen(PORT, () => {
  console.log(`App running at http://localhost:${PORT}`);
});
