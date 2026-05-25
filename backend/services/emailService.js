const nodemailer = require("nodemailer");

const createTransporter = () => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_APP_PASSWORD) {
    return null;
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_APP_PASSWORD
    }
  });
};

const sendEmail = async ({ to, subject, html, text }) => {
  const transporter = createTransporter();

  if (!transporter) {
    return { skipped: true, reason: "Email credentials are not configured" };
  }

  return transporter.sendMail({
    from: `"${process.env.EMAIL_FROM_NAME || "AI Recruitment"}" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    text,
    html
  });
};

const sendStatusEmail = async ({ application, job, status }) => {
  const readableStatus = status.replace(/_/g, " ");

  return sendEmail({
    to: application.candidateEmail,
    subject: `Application update for ${job.title}`,
    text: `Hello ${application.candidateName}, your application for ${job.title} is now ${readableStatus}.`,
    html: `
      <div style="font-family:Arial,sans-serif;line-height:1.6;color:#111827">
        <h2>Application update</h2>
        <p>Hello ${application.candidateName},</p>
        <p>Your application for <strong>${job.title}</strong> is now <strong>${readableStatus}</strong>.</p>
        <p>Thank you for your interest.</p>
      </div>
    `
  });
};

const sendInterviewEmail = async ({ application, job }) => {
  const when = application.interview?.scheduledAt
    ? new Date(application.interview.scheduledAt).toLocaleString()
    : "To be confirmed";

  return sendEmail({
    to: application.candidateEmail,
    subject: `Interview scheduled for ${job.title}`,
    text: `Hello ${application.candidateName}, your interview for ${job.title} is scheduled for ${when}.`,
    html: `
      <div style="font-family:Arial,sans-serif;line-height:1.6;color:#111827">
        <h2>Interview scheduled</h2>
        <p>Hello ${application.candidateName},</p>
        <p>Your interview for <strong>${job.title}</strong> is scheduled for <strong>${when}</strong>.</p>
        <p><strong>Mode:</strong> ${application.interview?.mode || "TBD"}</p>
        <p><strong>Location/Link:</strong> ${application.interview?.location || "TBD"}</p>
        <p>${application.interview?.notes || ""}</p>
      </div>
    `
  });
};

module.exports = { sendEmail, sendInterviewEmail, sendStatusEmail };
