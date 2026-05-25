const axios = require("axios");

const normalizeReview = (review, rawResponse = "") => ({
  score: Math.max(0, Math.min(100, Number(review.score) || 0)),
  matchedSkills: Array.isArray(review.matchedSkills) ? review.matchedSkills.slice(0, 20) : [],
  missingSkills: Array.isArray(review.missingSkills) ? review.missingSkills.slice(0, 20) : [],
  summary: String(review.summary || "No summary provided.").slice(0, 1200),
  recommendation: ["Strong shortlist", "Shortlist", "Hold", "Reject", "Manual review"].includes(
    review.recommendation
  )
    ? review.recommendation
    : "Manual review",
  rawResponse
});

const extractJson = (text) => {
  try {
    return JSON.parse(text);
  } catch (error) {
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) throw error;
    return JSON.parse(match[0]);
  }
};

const fallbackReview = (reason) =>
  normalizeReview(
    {
      score: 0,
      matchedSkills: [],
      missingSkills: [],
      summary: `AI review could not be completed: ${reason}`,
      recommendation: "Manual review"
    },
    reason
  );

const reviewCandidate = async ({ job, cvText }) => {
  if (!process.env.GROQ_API_KEY) {
    return fallbackReview("GROQ_API_KEY is not configured");
  }

  const model = process.env.GROQ_MODEL || "llama-3.1-70b-versatile";
  const prompt = `
You are an expert technical recruiter. Review the candidate CV against the job.

Return only valid JSON with this shape:
{
  "score": number from 0 to 100,
  "matchedSkills": string[],
  "missingSkills": string[],
  "summary": string,
  "recommendation": "Strong shortlist" | "Shortlist" | "Hold" | "Reject" | "Manual review"
}

Job title: ${job.title}
Job description: ${job.description}
Job requirements: ${(job.requirements || []).join(", ")}

Candidate CV text:
${cvText.slice(0, 15000)}
`;

  try {
    const { data } = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model,
        messages: [
          {
            role: "system",
            content:
              "You produce concise hiring reviews as strict JSON. Do not include markdown fences."
          },
          { role: "user", content: prompt }
        ],
        temperature: 0.2,
        response_format: { type: "json_object" }
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json"
        },
        timeout: 30000
      }
    );

    const content = data?.choices?.[0]?.message?.content || "{}";
    return normalizeReview(extractJson(content), content);
  } catch (error) {
    const message = error.response?.data?.error?.message || error.message;
    return fallbackReview(message);
  }
};

module.exports = { reviewCandidate };
