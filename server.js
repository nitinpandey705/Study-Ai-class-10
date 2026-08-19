const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 10000;

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Serve the StudyAI website
app.use(express.static(__dirname));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Health check for Render
app.get("/health", (req, res) => {
  res.json({
    ok: true,
    app: "StudyAI Class 10 V4"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`StudyAI Class 10 V4 running on port ${PORT}`);
});
