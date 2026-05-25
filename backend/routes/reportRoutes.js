const express = require("express");
const { getReports } = require("../controllers/reportController");
const { adminOnly, protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, adminOnly, getReports);

module.exports = router;
