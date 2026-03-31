// Return the current timestamp in ISO format for clean, readable logs.
const getTimestamp = () => {
  return new Date().toISOString();
};

// Print incoming messages in a consistent format.
const logMessage = (message) => {
  console.log(`[${getTimestamp()}] Incoming message: ${message}`);
};

module.exports = { logMessage };
