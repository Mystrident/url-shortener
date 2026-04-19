// Import mongoose to define schema and interact with MongoDB
import mongoose from "mongoose";
// Create a schema (structure) for storing URL data in MongoDB
const urlSchema = new mongoose.Schema(
  {
    // The original long URL provided by the user
    originalUrl: {
      type: String, // Data type is string
      required: true, // This field must be provided
    },

    // A unique short identifier (like abc123)
    shortId: {
      type: String, // Data type is string
      required: true, // This field must be provided
      unique: true, // Ensures no two documents have the same shortId
    },

    // The complete shortened URL (e.g., http://yourdomain/abc123)
    shortUrl: {
      type: String, // Stored as string
      required: true,
    },

    // Number of times the short URL has been visited , click analytics
    clicks: {
      type: Number,
      default: 0,
    },
  },
  {
    // Automatically adds createdAt and updatedAt fields
    timestamps: true,
  },
);

//now we have to create a model named "URL" using this schema
//this will allow us to interact with "urls" collections present inside mongodb

const URL = mongoose.model("URL", urlSchema);

// Export the model so it can be used in other parts of the application
export default URL;
