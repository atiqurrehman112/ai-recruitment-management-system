const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Job title is required"],
      trim: true,
      maxlength: 120
    },
    description: {
      type: String,
      required: [true, "Job description is required"],
      trim: true
    },
    requirements: {
      type: [String],
      default: []
    },
    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true
    },
    type: {
      type: String,
      enum: ["Full-time", "Part-time", "Contract", "Internship", "Remote"],
      default: "Full-time"
    },
    experienceLevel: {
      type: String,
      enum: ["Entry", "Mid", "Senior", "Lead"],
      default: "Mid"
    },
    salaryRange: {
      type: String,
      trim: true,
      default: ""
    },
    status: {
      type: String,
      enum: ["open", "closed"],
      default: "open"
    },
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  { timestamps: true }
);

jobSchema.index({ title: "text", description: "text", requirements: "text" });

module.exports = mongoose.model("Job", jobSchema);
