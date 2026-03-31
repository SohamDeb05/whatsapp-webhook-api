// Load the Express framework for building the REST API.
const express = require("express");

// Import the webhook routes from the dedicated route module.
const webhookRoutes = require("./routes/webhook");

const app = express();
const PORT = 3000;

// Parse incoming request bodies as JSON.
app.use(express.json());

// Register the webhook routes under the root path.
app.use("/", webhookRoutes);

// Start the server and listen for incoming requests on port 3000.
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
