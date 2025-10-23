const mongoose = require("mongoose");

const QuestionSchema = new mongoose.Schema({
  questions: [
    {
      id: Number,
      question: String,
      answer: String,
      categoryId: Number,
    },
  ],
});

module.exports = mongoose.model("Question", QuestionSchema);
