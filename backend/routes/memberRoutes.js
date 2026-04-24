const express = require("express");
const router = express.Router();
const Member = require("../models/Member");
const upload = require("../middleware/upload");

// ─── GET /api/members ─── Retrieve all members
router.get("/", async (req, res) => {
  try {
    const members = await Member.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: members.length, data: members });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ─── GET /api/members/:id ─── Retrieve a single member
router.get("/:id", async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    if (!member) {
      return res
        .status(404)
        .json({ success: false, message: "Member not found" });
    }
    res.status(200).json({ success: true, data: member });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ─── POST /api/members ─── Add a new member
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { name, registerNumber, role, email, phone, department } = req.body;

    // Server-side validation
    if (!name || !registerNumber || !role || !email) {
      return res.status(400).json({
        success: false,
        message: "Name, Register Number, Role, and Email are required.",
      });
    }

    const nameRegex = /^[A-Za-z\s]+$/;
    if (!nameRegex.test(name)) {
      return res.status(400).json({
        success: false,
        message: "Name must contain only letters and spaces.",
      });
    }

    const regNoRegex = /^[A-Za-z0-9]+$/;
    if (!regNoRegex.test(registerNumber)) {
      return res.status(400).json({
        success: false,
        message: "Register number must be alphanumeric (letters and numbers only).",
      });
    }

    // Check duplicate register number
    const existing = await Member.findOne({ registerNumber });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: "A member with this register number already exists.",
      });
    }

    const memberData = {
      name,
      registerNumber,
      role,
      email,
      phone,
      department,
      image: req.file ? req.file.filename : "",
    };

    const member = await Member.create(memberData);
    res.status(201).json({ success: true, data: member });
  } catch (error) {
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(", ") });
    }
    res.status(500).json({ success: false, message: error.message });
  }
});

// ─── DELETE /api/members/:id ─── Delete a member
router.delete("/:id", async (req, res) => {
  try {
    const member = await Member.findByIdAndDelete(req.params.id);
    if (!member) {
      return res
        .status(404)
        .json({ success: false, message: "Member not found" });
    }
    res.status(200).json({ success: true, message: "Member deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
