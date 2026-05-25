const fs = require("fs/promises");
const Application = require("../models/Application");
const Job = require("../models/Job");
const { asyncHandler } = require("../middleware/errorMiddleware");
const { extractTextFromPDF } = require("../services/cvParserService");
const { reviewCandidate } = require("../services/aiReviewService");
const { sendInterviewEmail, sendStatusEmail } = require("../services/emailService");

const applyForJob = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error("CV PDF is required");
  }

  const job = await Job.findById(req.params.jobId);
  if (!job || job.status !== "open") {
    await fs.unlink(req.file.path).catch(() => {});
    res.status(404);
    throw new Error("Open job not found");
  }

  const existing = await Application.findOne({ job: job._id, user: req.user._id });
  if (existing) {
    await fs.unlink(req.file.path).catch(() => {});
    res.status(409);
    throw new Error("You have already applied for this job");
  }

  const cvText = await extractTextFromPDF(req.file.path);
  if (!cvText) {
    await fs.unlink(req.file.path).catch(() => {});
    res.status(400);
    throw new Error("Could not extract text from the uploaded CV");
  }

  const aiReview = await reviewCandidate({ job, cvText });

  const application = await Application.create({
    job: job._id,
    user: req.user._id,
    candidateName: req.body.candidateName || req.user.name,
    candidateEmail: req.body.candidateEmail || req.user.email,
    candidatePhone: req.body.candidatePhone || req.user.phone,
    coverLetter: req.body.coverLetter || "",
    cv: {
      fileName: req.file.filename,
      originalName: req.file.originalname,
      filePath: req.file.path,
      mimeType: req.file.mimetype,
      size: req.file.size,
      text: cvText
    },
    aiReview,
    status: "under_review"
  });

  res.status(201).json({ application });
});

const getMyApplications = asyncHandler(async (req, res) => {
  const applications = await Application.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .populate("job", "title location type status");

  res.json({ applications });
});

const getAllApplications = asyncHandler(async (req, res) => {
  const { status, jobId } = req.query;
  const filter = {};
  if (status && status !== "all") filter.status = status;
  if (jobId) filter.job = jobId;

  const applications = await Application.find(filter)
    .sort({ createdAt: -1 })
    .populate("job", "title location type")
    .populate("user", "name email phone");

  res.json({ applications });
});

const updateApplicationStatus = asyncHandler(async (req, res) => {
  const { status, adminNotes } = req.body;
  const allowed = ["under_review", "shortlisted", "rejected"];

  if (!allowed.includes(status)) {
    res.status(400);
    throw new Error("Invalid status update");
  }

  const application = await Application.findByIdAndUpdate(
    req.params.id,
    { status, adminNotes },
    { new: true, runValidators: true }
  ).populate("job", "title");

  if (!application) {
    res.status(404);
    throw new Error("Application not found");
  }

  await sendStatusEmail({ application, job: application.job, status });

  res.json({ application });
});

const scheduleInterview = asyncHandler(async (req, res) => {
  const { scheduledAt, mode, location, notes } = req.body;

  if (!scheduledAt || !mode) {
    res.status(400);
    throw new Error("Interview date and mode are required");
  }

  const application = await Application.findByIdAndUpdate(
    req.params.id,
    {
      status: "interview_scheduled",
      interview: { scheduledAt, mode, location, notes }
    },
    { new: true, runValidators: true }
  ).populate("job", "title");

  if (!application) {
    res.status(404);
    throw new Error("Application not found");
  }

  await sendInterviewEmail({ application, job: application.job });

  res.json({ application });
});

module.exports = {
  applyForJob,
  getAllApplications,
  getMyApplications,
  scheduleInterview,
  updateApplicationStatus
};
