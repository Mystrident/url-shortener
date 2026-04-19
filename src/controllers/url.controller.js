// Import the service function that contains the business logic for creating short URLs
import {
  createShortUrlService,
  getOriginalUrlService,
} from "../services/url.service.js";

//  a controller function to handle incoming requests for creating short URLs
const createShortUrl = async (req, res) => {
  try {
    // Extract originalUrl from the request body
    const { originalUrl } = req.body;

    // Check if originalUrl is provided
    // If not, return a 400 Bad Request response
    if (!originalUrl) {
      return res.status(400).json({ message: "URL is required" });
    }

    // Call the service function to generate and store the short URL
    const data = await createShortUrlService(originalUrl);

    // Send a success response with status 201 (Created) and the result data
    res.status(201).json(data);
  } catch (error) {
    // If any error occurs, send a 500 Internal Server Error response
    res.status(500).json({ message: "Server error" });
  }
};

// Export another controller function to handle redirection requests
const redirectToOriginal = async (req, res) => {
  try {
    // Extract shortId from URL parameters (e.g., /abc123 → shortId = "abc123")
    const { shortId } = req.params;

    // Call the service to get the original URL corresponding to the shortId
    const originalUrl = await getOriginalUrlService(shortId);

    // If no URL is found, return a 404 Not Found response
    if (!originalUrl) {
      return res.status(404).json({ message: "URL not found" });
    }

    // Redirect the user to the original URL
    // This sends an HTTP redirect response to the browser
    return res.redirect(originalUrl);
  } catch (error) {
    // If any error occurs, return a 500 Internal Server Error response
    res.status(500).json({ message: "Server error" });
  }
};

export { createShortUrl, redirectToOriginal };
