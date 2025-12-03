import mongoose from "mongoose";
import app from "./app";
import connectDB from "./config/db";
import env from "./config/env";
import AuthService from "./modules/auth/auth.service";

console.log("env.port checking", env.port);

// Initialize database connection for Vercel
let isDBConnected = false;

const initializeDB = async () => {
  if (!isDBConnected) {
    try {
      console.log("=== DB INITIALIZATION DEBUG ===");
      console.log("MongoURI exists:", !!env.mongoURI);
      console.log("MongoURI length:", env.mongoURI ? env.mongoURI.length : 0);
      console.log(
        "MongoURI starts with:",
        env.mongoURI ? env.mongoURI.substring(0, 20) + "..." : "empty"
      );
      console.log("NODE_ENV:", env.nodeEnv);
      console.log("VERCEL:", !!process.env.VERCEL);

      if (!env.mongoURI) {
        throw new Error("DATABASE_URL environment variable is not set");
      }

      await connectDB(env.mongoURI);

      // Wait for connection to be ready
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Check if connection is ready
      if (mongoose.connection.readyState !== 1) {
        throw new Error("Database connection not ready");
      }

      isDBConnected = true;
      console.log("✅ Database connected successfully");

      // Create default admin if not exists
      await AuthService.createDefaultAdmin();
      console.log("✅ Default admin created/verified");
    } catch (error) {
      console.error("❌ Failed to connect to database:", error);

      console.error("Error details:", {
        message: error instanceof Error ? error.message : "Unknown error",
        name: error instanceof Error ? error.name : "Unknown",
        code: (error as any)?.code || "Unknown",
      });
      // Don't set isDBConnected = true on error
    }
  }
};

// Initialize DB on every request (for serverless)
app.use(async (req, res, next) => {
  console.log("=== MIDDLEWARE TRIGGERED ===");
  console.log("Request path:", req.path);
  console.log("isDBConnected:", isDBConnected);
  await initializeDB();
  next();
});

const startServer = async () => {
  try {
    console.log("🔄 Starting server initialization...");

    // Connect to database first
    await connectDB(env.mongoURI);

    // Wait a bit to ensure connection is fully established
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Check if connection is ready
    if (mongoose.connection.readyState !== 1) {
      throw new Error("Database connection not ready");
    }

    // Create default admin if not exists
    console.log("🔄 Creating default admin...");
    await AuthService.createDefaultAdmin();
    console.log("✅ Default admin created/verified");

    app.listen(env.port, () => {
      console.log(`🚀 Server running on port ${env.port}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
  }
};

// Export the app for Vercel serverless functions
export default app;

// Start server only if not in Vercel environment
// This handles both development and production (e.g., Render)
if (!process.env.VERCEL) {
  startServer();
}
