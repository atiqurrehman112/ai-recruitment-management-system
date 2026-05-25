const express = require("express");
const {
  applyForJob,
  getAllApplications,
  getMyApplications,
  scheduleInterview,
  updateApplicationStatus
} = require("../controllers/applicationController");
const { adminOnly, protect } = require("../middleware/authMiddleware");
const uploadCV = require("../middleware/uploadMiddleware");

const router = express.Router();

router.post("/jobs/:jobId/apply", protect, uploadCV.single("cv"), applyForJob);
router.get("/me", protect, getMyApplications);
router.get("/", protect, adminOnly, getAllApplications);
router.patch("/:id/status", protect, adminOnly, updateApplicationStatus);
router.patch("/:id/interview", protect, adminOnly, scheduleInterview);

module.exports = router;
