const express = require("express");
const router = express.Router();
const Customer = require("../models/Customer");

// ADD CUSTOMER
router.post("/add", async (req, res) => {
  try {
    const customer = new Customer(req.body);
    await customer.save();
    res.json({ message: "Customer added" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET ALL CUSTOMERS
router.get("/", async (req, res) => {
  try {
    const customers = await Customer.find();
    res.json(customers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE CUSTOMER
router.delete("/:id", async (req, res) => {
  try {
    await Customer.findByIdAndDelete(req.params.id);
    res.json({ message: "Customer deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;