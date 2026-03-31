// Create a router instance so webhook routes stay separate from server setup.
const express = require("express");
const { handleWebhook } = require("../controllers/webhookController");

const router = express.Router();

// Accept simulated WhatsApp messages at POST /webhook.
router.post("/webhook", handleWebhook);

module.exports = router;
