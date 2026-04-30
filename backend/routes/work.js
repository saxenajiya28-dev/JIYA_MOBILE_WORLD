const express = require("express");
const router = express.Router();
const Work = require("../models/Work");

// ADD WORK
router.post("/add", async (req, res) => {
  try {
    const work = new Work(req.body);
    await work.save();
    res.json({ message: "Work added" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET ALL WORK
router.get("/", async (req, res) => {
  try {
    const work = await Work.find().populate("customer");
    res.json(work);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE WORK
router.delete("/:id", async (req, res) => {
  try {
    await Work.findByIdAndDelete(req.params.id);
    res.json({ message: "Work deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;