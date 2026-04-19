import dotenv from "dotenv"; // Import the dotenv package to load environment variables from a .env file
import app from "./src/app.js"; // Import the Express app instance from your app.js file
import connectDB from "./src/config/db.js"; // Import the database connection function

dotenv.config(); // Load environment variables from .env into process.env

const PORT = process.env.PORT || 3000; // Set the PORT value

await connectDB(); // Connect to the database before starting the server

// Start the server and listen on the specified PORT
app.listen(PORT, () => {
  // Log a message to confirm the server is running
  console.log(`Server running on port ${PORT}`);
});
