const express = require("express");
const router = express.Router();
const Question = require("../models/Question");

// Отримати підготовчі питання по категорії
router.get("/:category", async (req, res) => {
  try {
    const categoryName = req.params.category;
    const questions = await Question.find({ category: categoryName });
    res.json(questions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Оновити питання
router.patch("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const updated = await Question.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Видалити питання
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const deleted = await Question.findByIdAndDelete(id);
    res.json(deleted);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
