require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./db");

const categoryRoutes = require("./routes/categories"); // <- plural
const preparationRoutes = require("./routes/preparation");
const openaiRoutes = require("./routes/openAI");

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

// Роутинг
app.use("/categories", categoryRoutes);
app.use("/openai", openaiRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
