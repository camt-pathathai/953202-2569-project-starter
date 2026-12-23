// src/services/exampleService.js — EXAMPLE MODULE.
// Service = the logic for working with the data (find, add, update, delete).
// Today it uses an in-memory array; from 4 Feb you will switch to MongoDB here,
// and the controller and views will not need to change.
const examples = require('../models/example');

function getAll() {
  return examples;
}

function getById(id) {
  return examples.find((item) => item.id === Number(id));
}

module.exports = { getAll, getById };
