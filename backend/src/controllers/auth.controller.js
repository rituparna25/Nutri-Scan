import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

// helper to sign JWT
function signToken(user) {
  return jwt.sign(
    { id: user._id.toString(), email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );
}

// POST /api/auth/register
export async function registerUser(req, res) {
  try {
    const { fullName, email, password } = req.body;
    if (!fullName || !email || !password) {
      return res.status(400).json({ message: "fullName, email, password are required" });
    }

    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ message: "Email already registered" });

    const user = await User.create({ fullName, email, password });
    const token = signToken(user);

    return res.status(201).json({
      user: { id: user._id, fullName: user.fullName, email: user.email },
      token,
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "Email already registered" });
    }
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
}

// POST /api/auth/login
export async function loginUser(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: "email and password are required" });

    const user = await User.findOne({ email }).select("+password");
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const ok = await user.comparePassword(password);
    if (!ok) return res.status(401).json({ message: "Invalid credentials" });

    const token = signToken(user);
    // fetch clean user (without password)
    const safe = await User.findById(user._id).lean();
    return res.json({
      user: { id: safe._id, fullName: safe.fullName, email: safe.email },
      token,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
}

// GET /api/auth/me  (requires auth middleware)
export async function getMe(req, res) {
  try {
    const me = await User.findById(req.user.id).lean();
    if (!me) return res.status(404).json({ message: "User not found" });
    return res.json({ user: { id: me._id, fullName: me.fullName, email: me.email } });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
}

// controllers/auth.controller.js
export const logout = (req, res) => {
  // If you used httpOnly cookies for auth, clear it here:
  // (No-op if you used localStorage on the client.)
  try {
    res.clearCookie("token", {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });
  } catch (_) {
    // ignore if no cookie set
  }
  return res.status(200).json({ message: "Logged out" });
};
