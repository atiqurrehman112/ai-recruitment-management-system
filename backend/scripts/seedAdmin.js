require("dotenv").config();
const connectDB = require("../config/db");
const User = require("../models/User");

const seedAdmin = async () => {
  await connectDB();

  const name = process.env.ADMIN_NAME || "System Admin";
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env");
  }

  const existing = await User.findOne({ email });
  if (existing) {
    existing.name = name;
    existing.role = "admin";
    if (password) existing.password = password;
    await existing.save();
    console.log(`Updated admin: ${email}`);
    return;
  }

  await User.create({ name, email, password, role: "admin" });
  console.log(`Created admin: ${email}`);
};

seedAdmin()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error.message);
    process.exit(1);
  });
