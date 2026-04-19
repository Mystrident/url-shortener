//mongodb doesnt have auto increment like sql, so we manually create a counter

// Import mongoose to define schema and interact with MongoDB
import mongoose from "mongoose";

// Create a schema for storing counters (used for incremental IDs)
const counterSchema = new mongoose.Schema({
  // Name of the counter (e.g., "url", "user", etc.)
  name: {
    type: String, // Stored as string
    required: true, // Must be provided
  },

  // Sequence value that keeps increasing
  seq: {
    type: Number, // Stored as number
    default: 0, // Starts from 0 if not set
  },
});

// Create a model named "Counter" using the schema
// This will create/use a "counters" collection in MongoDB
const Counter = mongoose.model("Counter", counterSchema);

// Export the model so it can be used to generate incremental IDs
export default Counter;
