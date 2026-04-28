const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;
const API_KEY = "suryaX_9f3kL2pQ7z";

app.get("/", (req, res) => {
  res.send("API Running 🚀");
});

app.get("/anime", (req, res) => {
  const { apikey } = req.query;

  if (apikey !== API_KEY) {
    return res.status(403).json({ status: false, message: "Invalid API Key" });
  }

  res.json({
    status: true,
    result: "Naruto 😎"
  });
});

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
