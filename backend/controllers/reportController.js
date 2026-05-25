const Application = require("../models/Application");
const Job = require("../models/Job");
const User = require("../models/User");
const { asyncHandler } = require("../middleware/errorMiddleware");

const getReports = asyncHandler(async (req, res) => {
  const [
    totalJobs,
    openJobs,
    totalApplications,
    totalUsers,
    statusBreakdown,
    jobApplicationCounts,
    scoreStats
  ] = await Promise.all([
    Job.countDocuments(),
    Job.countDocuments({ status: "open" }),
    Application.countDocuments(),
    User.countDocuments({ role: "user" }),
    Application.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
    Application.aggregate([
      { $group: { _id: "$job", count: { $sum: 1 }, averageScore: { $avg: "$aiReview.score" } } },
      { $sort: { count: -1 } },
      { $limit: 8 },
      {
        $lookup: {
          from: "jobs",
          localField: "_id",
          foreignField: "_id",
          as: "job"
        }
      },
      { $unwind: "$job" },
      { $project: { title: "$job.title", count: 1, averageScore: { $round: ["$averageScore", 1] } } }
    ]),
    Application.aggregate([
      {
        $group: {
          _id: null,
          averageScore: { $avg: "$aiReview.score" },
          topScore: { $max: "$aiReview.score" },
          lowScore: { $min: "$aiReview.score" }
        }
      }
    ])
  ]);

  res.json({
    totals: {
      totalJobs,
      openJobs,
      totalApplications,
      totalUsers,
      averageScore: Number((scoreStats[0]?.averageScore || 0).toFixed(1)),
      topScore: scoreStats[0]?.topScore || 0,
      lowScore: scoreStats[0]?.lowScore || 0
    },
    statusBreakdown: statusBreakdown.reduce((acc, item) => {
      acc[item._id] = item.count;
      return acc;
    }, {}),
    jobApplicationCounts
  });
});

module.exports = { getReports };
