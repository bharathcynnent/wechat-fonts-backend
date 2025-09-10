const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = 3000;

// Enable CORS so WeChat Mini Program can access
app.use(cors());

// Serve fonts statically
app.use("/fonts", express.static(path.join(__dirname, "fonts")));

// Basic route for testing
app.get("/", (req, res) => {
  res.send("Font server is running 🚀");
});

app.listen(PORT, () => {
  console.log(`✅ Font server running at http://localhost:${PORT}`);
});
