import mongoose from "mongoose";
import logger from "./logger";

const connectDB = async (mongoURI: string, retries = 3) => {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      console.log(
        `=== MONGODB CONNECTION DEBUG (Attempt ${attempt}/${retries}) ===`
      );
      console.log("Connecting to MongoDB...");
      console.log("URI length:", mongoURI.length);
      console.log("URI starts with:", mongoURI.substring(0, 20) + "...");

      // Enable buffering to prevent queries before connection
      mongoose.set("bufferCommands", true);

      await mongoose.connect(mongoURI, {
        serverSelectionTimeoutMS: 30000, // Increased to 30 seconds
        socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
        connectTimeoutMS: 30000, // Connection timeout
        maxPoolSize: 10, // Maintain up to 10 socket connections
        minPoolSize: 5, // Maintain a minimum of 5 socket connections
        maxIdleTimeMS: 30000, // Close connections after 30 seconds of inactivity
        retryWrites: true, // Retry failed writes
        retryReads: true, // Retry failed reads
      });

      // Wait for connection to be ready
      await mongoose.connection.asPromise();

      logger.info("✅ MongoDB connected successfully");
      console.log("✅ MongoDB connected successfully");
      return; // Success, exit the retry loop
    } catch (error) {
      logger.error(
        `❌ MongoDB connection failed (Attempt ${attempt}/${retries}):`,
        error
      );
      console.error(
        `❌ MongoDB connection failed (Attempt ${attempt}/${retries}):`,
        error
      );
      console.error("Error details:", {
        message: error instanceof Error ? error.message : "Unknown error",
        name: error instanceof Error ? error.name : "Unknown",
        code: (error as any)?.code || "Unknown",
      });

      if (attempt < retries) {
        console.log(
          `⏳ Retrying connection in 5 seconds... (${attempt}/${retries})`
        );
        await new Promise((resolve) => setTimeout(resolve, 5000));
      } else {
        console.error("❌ All connection attempts failed");
        // Don't exit in serverless environment
        if (process.env.VERCEL) {
          console.error("Running on Vercel, not exiting process");
        } else {
          process.exit(1); // exit app if DB fails in non-serverless
        }
      }
    }
  }
};

export default connectDB;
