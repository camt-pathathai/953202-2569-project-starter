// src/routes/index.js — SHARED FILE: claim it in team chat before editing.
// Register each module's router here (one line per module).
import express from 'express';
import exampleRoutes from './examples.js';
// import eventRoutes from './events.js';    // Module A (example)
// import clubRoutes from './clubs.js';      // Module B (example)
// import registrationRoutes from './registrations.js'; // Module C (example)

const router = express.Router();

router.get('/', (req, res) => {
  res.render('index', { title: 'Home' });
});

router.use('/examples', exampleRoutes);
// router.use('/events', eventRoutes);
// router.use('/clubs', clubRoutes);
// router.use('/registrations', registrationRoutes);

export default router;
