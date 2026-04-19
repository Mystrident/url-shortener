import express from "express";

// Import the controller function that handles URL shortening logic
import {
  createShortUrl,
  redirectToOriginal,
} from "../controllers/url.controller.js";

// Create a new router instance
// Routers help organize routes into separate files
const router = express.Router();

// Define a POST route at "/shorten"
// When a POST request is made to this endpoint,
// the createShortUrl function will be executed
router.post("/shorten", createShortUrl);
router.get("/:shortId", redirectToOriginal);
console.log("URL routes loaded");

// Export the router so it can be used in app.js
export default router;
