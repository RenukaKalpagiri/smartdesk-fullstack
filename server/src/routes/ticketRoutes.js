import express from "express";

import { protect } from "../middleware/authMiddleware.js";

import {
  createTicket,
  getTickets,
  getTicketById,
  updateTicket,
  deleteTicket,
} from "../controllers/ticketController.js";

const router = express.Router();

// All ticket routes require login
router.use(protect);

// Create a ticket
router.post("/", createTicket);

// Get all permitted tickets
router.get("/", getTickets);

// Get one ticket
router.get("/:id", getTicketById);

// Update a ticket
router.put("/:id", updateTicket);

// Delete a ticket
router.delete("/:id", deleteTicket);

export default router;