// src/routes/examples.js — EXAMPLE MODULE. Copy this pattern for your own module,
// then delete the example files before Milestone 1.
// Route = which URL calls which controller function.
import express from 'express';
import * as controller from '../controllers/exampleController.js';

const router = express.Router();

router.get('/', controller.list);      // GET /examples      -> list page
router.get('/:id', controller.detail); // GET /examples/:id  -> detail page

export default router;
