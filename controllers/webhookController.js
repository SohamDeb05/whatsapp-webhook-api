// Import the logger helper so incoming messages are logged consistently.
const { logMessage } = require("../utils/logger");

// Handle POST /webhook requests and return a reply based on the message text.
const handleWebhook = (req, res) => {
  // Read the message value from the JSON request body.
  const { message } = req.body;

  // Log the incoming message with a timestamp for easier debugging.
  logMessage(message);

  // Pick the correct reply based on the incoming WhatsApp-style message.
  if (message === "Hi") {
    return res.json({ reply: "Hello" });
  }

  if (message === "Bye") {
    return res.json({ reply: "Goodbye" });
  }

  // Fall back to a default reply when the message is unknown.
  return res.json({ reply: "I don't understand" });
};

module.exports = { handleWebhook };
