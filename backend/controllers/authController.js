const User = require("../models/User");
const generateToken = require("../utils/generateToken");
const { asyncHandler } = require("../middleware/errorMiddleware");

const formatUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  role: user.role
});

const register = asyncHandler(async (req, res) => {
  const { name, email, password, phone, adminInviteCode } = req.body;

  if (!name || !email || !password) {
    res.status(400);
    throw new Error("Name, email, and password are required");
  }

  const role =
    adminInviteCode &&
    process.env.ADMIN_INVITE_CODE &&
    adminInviteCode === process.env.ADMIN_INVITE_CODE
      ? "admin"
      : "user";

  const user = await User.create({ name, email, password, phone, role });

  res.status(201).json({
    user: formatUser(user),
    token: generateToken(user)
  });
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400);
    throw new Error("Email and password are required");
  }

  const user = await User.findOne({ email }).select("+password");

  if (!user || !(await user.matchPassword(password))) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  res.json({
    user: formatUser(user),
    token: generateToken(user)
  });
});

const me = asyncHandler(async (req, res) => {
  res.json({ user: formatUser(req.user) });
});

module.exports = { login, me, register };
