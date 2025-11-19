// backend/routes/dashboard.js
import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Protected route example
router.get("/profile", authMiddleware, async (req, res) => {
  try {
    // req.user is set in authMiddleware
    res.status(200).json({ message: "Profile fetched successfully", user: req.user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
