const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    candidateName: {
      type: String,
      required: true,
      trim: true
    },
    candidateEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },
    candidatePhone: {
      type: String,
      trim: true,
      default: ""
    },
    coverLetter: {
      type: String,
      trim: true,
      default: ""
    },
    cv: {
      fileName: String,
      originalName: String,
      filePath: String,
      mimeType: String,
      size: Number,
      text: String
    },
    aiReview: {
      score: {
        type: Number,
        min: 0,
        max: 100,
        default: 0
      },
      matchedSkills: {
        type: [String],
        default: []
      },
      missingSkills: {
        type: [String],
        default: []
      },
      summary: {
        type: String,
        default: ""
      },
      recommendation: {
        type: String,
        enum: ["Strong shortlist", "Shortlist", "Hold", "Reject", "Manual review"],
        default: "Manual review"
      },
      rawResponse: {
        type: String,
        default: ""
      }
    },
    status: {
      type: String,
      enum: ["submitted", "under_review", "shortlisted", "rejected", "interview_scheduled"],
      default: "submitted"
    },
    adminNotes: {
      type: String,
      default: ""
    },
    interview: {
      scheduledAt: Date,
      mode: {
        type: String,
        enum: ["Phone", "Video", "On-site", ""],
        default: ""
      },
      location: {
        type: String,
        default: ""
      },
      notes: {
        type: String,
        default: ""
      }
    }
  },
  { timestamps: true }
);

applicationSchema.index({ job: 1, user: 1 }, { unique: true });
applicationSchema.index({ status: 1, createdAt: -1 });

module.exports = mongoose.model("Application", applicationSchema);
