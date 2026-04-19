// Import the Express framework
import express from "express";
import urlRoutes from "./routes/url.routes.js";

// Create an Express application instance
const app = express();

// Middleware to parse incoming JSON requests
// This allows us to access request body data using req.body
app.use(express.json());

app.use("/api/url", urlRoutes);
// Define a route for GET requests to the root URL "/"
// When someone visits "/", this function will run
app.get("/", (req, res) => {
  // Send a simple response back to the client
  res.send("API is running");
});

// Export the app so it can be used in other files (like server.js)
export default app;
