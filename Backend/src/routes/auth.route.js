const express = require("express");
const router = express.Router();

router.post("/register", (_req, res) => {
  res.status(503).json({ message: "Registration is not available." });
});

module.exports = router;
