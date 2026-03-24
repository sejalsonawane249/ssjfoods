import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { ordersTable } from "@workspace/db/schema";

const router: IRouter = Router();

router.post("/orders", async (req, res) => {
  try {
    const { customerName, customerEmail, address, phone, items, totalAmount } = req.body;
    if (!customerName || !customerEmail || !address || !phone || !items || !totalAmount) {
      res.status(400).json({ error: "validation_error", message: "All fields are required" });
      return;
    }
    const [order] = await db.insert(ordersTable).values({
      customerName,
      customerEmail,
      address,
      phone,
      items,
      totalAmount,
      status: "pending",
    }).returning();
    res.status(201).json(order);
  } catch (err) {
    req.log.error({ err }, "Failed to create order");
    res.status(500).json({ error: "internal_error", message: "Failed to create order" });
  }
});

export default router;
