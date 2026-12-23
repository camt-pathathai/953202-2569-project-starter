// src/controllers/exampleController.js — EXAMPLE MODULE.
// Controller = handles the request: asks the service for data, then renders a view.
import * as exampleService from '../services/exampleService.js';

export function list(req, res) {
  const examples = exampleService.getAll();
  res.render('examples/list', { title: 'Examples', examples });
}

export function detail(req, res) {
  const example = exampleService.getById(req.params.id);
  if (!example) {
    return res.status(404).render('404', { title: 'Not found' });
  }
  res.render('examples/detail', { title: example.title, example });
}
