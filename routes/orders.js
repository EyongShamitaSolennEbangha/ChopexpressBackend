import express from "express";
import MenuItem from "../models/MenuItem.js";
import Order from "../models/Order.js";
import User from "../models/User.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

// POST /api/orders  (auth required)
router.post("/", requireAuth, async (req, res) => {
  try {
    const { items, address } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "Order must contain at least one item" });
    }
    if (!address || !address.trim()) {
      return res.status(400).json({ error: "Delivery address is required" });
    }

    // Build order items with authoritative prices from DB
    const orderItems = [];
    let total = 0;

    for (const i of items) {
      const menuItem = await MenuItem.findById(i.id);
      if (!menuItem) {
        return res.status(400).json({ error: `Menu item ${i.id} not found` });
      }
      const quantity = Number(i.quantity) || 1;
      orderItems.push({
        menuItem: menuItem._id,
        name: menuItem.name,
        price: menuItem.price,
        quantity,
      });
      total += menuItem.price * quantity;
    }

    const order = await Order.create({
      user: req.userId,
      items: orderItems,
      total,
      address: address.trim(),
    });

    // Persist address on user profile for convenience
    await User.findByIdAndUpdate(req.userId, { address: address.trim() });

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/orders  (auth required - current user's orders)
router.get("/", requireAuth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/orders/:id  (auth required - must own the order)
router.get("/:id", requireAuth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ error: "Order not found" });
    if (order.user.toString() !== req.userId) {
      return res.status(403).json({ error: "Not authorized to view this order" });
    }
    res.json(order);
  } catch (err) {
    res.status(404).json({ error: "Order not found" });
  }
});

export default router;
