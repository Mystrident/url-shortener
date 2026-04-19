// Import the URL model to interact with the URLs collection in MongoDB
import URL from "../models/url.model.js";

// Import the Base62 encoding function to convert numbers into short strings
import encodeBase62 from "../utils/base62.js";

// Import the function to get the next incremental ID
import getNextSequence from "../utils/getNextSequence.js";

// Get the base URL from environment variables (ex http://localhost:3000)
const BASE_URL = process.env.BASE_URL;

// Export a service function that handles the logic for creating a short URL
const createShortUrlService = async (originalUrl) => {
  // 1. Generate a unique incremental number (e.g., 1, 2, 3...)
  const seq = await getNextSequence("url");

  // 2. Convert the number into a Base62 string (short ID)
  const shortId = encodeBase62(seq);

  // 3. Construct the full shortened URL using base URL and short ID
  const shortUrl = `${BASE_URL}/${shortId}`;

  // 4. Store the new URL document in the database
  const newUrl = await URL.create({
    originalUrl, // Original long URL provided by user
    shortId, // Encoded short identifier
    shortUrl, // Complete short URL
  });

  // Return the created document
  return newUrl;
};

// Define a service function to get the original URL using the shortId
const getOriginalUrlService = async (shortId) => {
  // Search the database for a document with the given shortId
  const url = await URL.findOne({ shortId });

  // If no matching document is found, return null
  if (!url) return null;

  // Increment the click count by 1
  // This tracks how many times the short URL has been accessed
  url.clicks += 1;

  // Save the updated document back to the database
  await url.save();

  // Return the original long URL
  return url.originalUrl;
};

export { createShortUrlService, getOriginalUrlService };
