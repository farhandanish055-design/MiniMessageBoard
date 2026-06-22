// Import Express
const express = require("express");

// Import path module
const path = require("node:path");

// Import router
const indexRouter = require("./routes/indexRouter");

// Create Express app
const app = express();

// Parse form data into req.body
app.use(express.urlencoded({ extended: true }));

// Tell Express where EJS files live
app.set("views", path.join(__dirname, "views"));

// Use EJS
app.set("view engine", "ejs");

// Use router
app.use("/", indexRouter);

// Port
const PORT = 3000;

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});