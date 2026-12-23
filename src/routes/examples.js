// src/routes/examples.js — EXAMPLE MODULE. Copy this pattern for your own module,
// then delete the example files before Milestone 1.
// Route = which URL calls which controller function.
const express = require('express');
const router = express.Router();
const controller = require('../controllers/exampleController');

router.get('/', controller.list);      // GET /examples      -> list page
router.get('/:id', controller.detail); // GET /examples/:id  -> detail page

module.exports = router;
