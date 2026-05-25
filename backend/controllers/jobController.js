const Job = require("../models/Job");
const Application = require("../models/Application");
const { asyncHandler } = require("../middleware/errorMiddleware");

const parseRequirements = (requirements) => {
  if (Array.isArray(requirements)) return requirements.map((item) => String(item).trim()).filter(Boolean);
  if (typeof requirements === "string") {
    return requirements
      .split(/\r?\n|,/)
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
};

const createJob = asyncHandler(async (req, res) => {
  const job = await Job.create({
    ...req.body,
    requirements: parseRequirements(req.body.requirements),
    postedBy: req.user._id
  });

  res.status(201).json({ job });
});

const getJobs = asyncHandler(async (req, res) => {
  const { search, status = "open" } = req.query;
  const filter = {};

  if (status !== "all") filter.status = status;
  if (search) filter.$text = { $search: search };

  const jobs = await Job.find(filter).sort({ createdAt: -1 }).populate("postedBy", "name email");
  res.json({ jobs });
});

const getJobById = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id).populate("postedBy", "name email");

  if (!job) {
    res.status(404);
    throw new Error("Job not found");
  }

  res.json({ job });
});

const updateJob = asyncHandler(async (req, res) => {
  const updates = { ...req.body };
  if (updates.requirements !== undefined) updates.requirements = parseRequirements(updates.requirements);

  const job = await Job.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true
  });

  if (!job) {
    res.status(404);
    throw new Error("Job not found");
  }

  res.json({ job });
});

const deleteJob = asyncHandler(async (req, res) => {
  const applicationCount = await Application.countDocuments({ job: req.params.id });

  if (applicationCount > 0) {
    res.status(400);
    throw new Error("Cannot delete a job that already has applications. Close it instead.");
  }

  const job = await Job.findByIdAndDelete(req.params.id);

  if (!job) {
    res.status(404);
    throw new Error("Job not found");
  }

  res.json({ message: "Job deleted" });
});

module.exports = { createJob, deleteJob, getJobById, getJobs, updateJob };
