const express = require("express");
const router = express.Router();
const { generateAnswer } = require("../services/openAIServices");

router.post("/ask", async (req, res) => {
  try {
    const { question } = req.body;
    if (!question)
      return res.status(400).json({ message: "Question is required" });

    const answer = await generateAnswer(question);
    res.json({ answer });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
