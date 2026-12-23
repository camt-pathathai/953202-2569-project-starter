// src/models/example.js — EXAMPLE MODULE.
// Model = the shape of your data. For now: an in-memory array (resets when the app restarts).
// Each entity needs 4–6 fields, including at least one that is not text (date, number or category).
const examples = [
  { id: 1, title: 'Welcome party', date: '2027-01-29', capacity: 50, category: 'Social' },
  { id: 2, title: 'Web dev workshop', date: '2027-02-05', capacity: 30, category: 'Academic' },
  { id: 3, title: 'Football match', date: '2027-02-12', capacity: 22, category: 'Sport' },
];

module.exports = examples;
