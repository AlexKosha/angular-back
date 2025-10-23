const express = require("express");
const router = express.Router();
const Category = require("../models/Category");
const Question = require("../models/Question");

// Отримати всі категорії
router.get("/", async (req, res) => {
  try {
    const categoryDoc = await Category.findOne().lean();
    if (!categoryDoc)
      return res.status(404).json({ message: "Categories not found" });
    console.log(categoryDoc);
    // Повертаємо лише масив categories
    res.json(categoryDoc.categories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:name", async (req, res) => {
  try {
    const categoryName = req.params.name;

    // Беремо документ categories (всі категорії в одному документі)
    const categoryDoc = await Category.findOne().lean();
    if (!categoryDoc)
      return res.status(404).json({ message: "Categories not found" });

    // Знаходимо категорію по name
    console.log(categoryDoc);
    const category = categoryDoc.categories.find(
      (c) => c.name.toLowerCase() === categoryName.toLowerCase()
    );
    if (!category)
      return res.status(404).json({ message: "Category not found" });

    const categoryId = category.id; // беремо id категорії

    // Беремо документ questions (всі питання в одному документі)
    const questionDoc = await Question.findOne().lean();
    if (!questionDoc) return res.json([]);

    // Фільтруємо питання за categoryId
    const questions = questionDoc.questions.filter(
      (q) => q.categoryId === categoryId
    );

    res.json(questions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/questions/:questionId", async (req, res) => {
  try {
    const { questionId } = req.params;
    const { answer } = req.body;

    if (!answer) {
      return res.status(400).json({ message: "Answer is required" });
    }

    // Беремо документ questions
    const questionDoc = await Question.findOne();
    console.log(questionDoc.questions);
    if (!questionDoc || !Array.isArray(questionDoc.questions)) {
      return res.status(404).json({ message: "Questions not found" });
    }

    // Знаходимо питання по id
    const questionIndex = questionDoc.questions.findIndex(
      (q) => q.id.toString() === questionId.toString()
    );

    if (questionIndex === -1) {
      return res.status(404).json({ message: "Question not found" });
    }

    // Оновлюємо поле answer
    questionDoc.questions[questionIndex].answer = answer;

    // Зберігаємо документ
    await questionDoc.save();

    res.json({
      message: "Answer updated successfully",
      question: questionDoc.questions[questionIndex],
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Видалити питання по id (з масиву questions)
router.delete("/:questionId", async (req, res) => {
  try {
    const { questionId } = req.params;
    const questionDoc = await Question.findOne();

    // Фільтруємо масив
    questionDoc.questions = questionDoc.questions.filter(
      (q) => q._id.toString() !== questionId
    );

    await questionDoc.save();
    res.json({ message: "Question deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
