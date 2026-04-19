import mongoose from "mongoose"; // Import the mongoose library to interact with MongoDB

// Create an async function to connect to the database
const connectDB = async () => {
  try {
    // Attempt to connect to MongoDB using the connection string from environment variables, process.env.MONGO_URI should contain the mongodb connection string
    await mongoose.connect(process.env.MONGO_URI);

    // If connection is successful, log a confirmation message
    console.log("MongoDB connected");
  } catch (error) {
    // If there is an error during connection, log the error details
    console.error(error);

    //exit the application with failure code (1 = error)
    //this prevents server from running without db connection
    process.exit(1);
  }
};

export default connectDB; // Export the connectDB function so it can be used in other files
