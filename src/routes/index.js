// src/routes/index.js — SHARED FILE: claim it in team chat before editing.
// Register each module's router here (one line per module).
const express = require('express');
const router = express.Router();

const exampleRoutes = require('./examples');
// const eventRoutes = require('./events');    // Module A (example)
// const clubRoutes = require('./clubs');      // Module B (example)
// const registrationRoutes = require('./registrations'); // Module C (example)

router.get('/', (req, res) => {
  res.render('index', { title: 'Home' });
});

router.use('/examples', exampleRoutes);
// router.use('/events', eventRoutes);
// router.use('/clubs', clubRoutes);
// router.use('/registrations', registrationRoutes);

module.exports = router;
