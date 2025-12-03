import dotenv from "dotenv";
import path from "path";
import connectDB from "../config/db";
import { Query } from "../models/query.model";
import { seedQueries } from "./seedQueries";

// Load environment variables
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

const clearAndSeed = async () => {
  try {
    console.log("Starting clear and seed process...");

    // Connect to database
    const mongoURI =
      process.env.MONGODB_URI || "mongodb://localhost:27017/gateway-holidays";
    await connectDB(mongoURI);
    console.log("Connected to database");

    // Clear existing queries
    console.log("\n🗑️  Clearing existing queries...");
    const deleteResult = await Query.deleteMany({});
    console.log(`✅ Deleted ${deleteResult.deletedCount} existing queries`);

    // Seed new queries
    console.log("\n🌱 Seeding new queries...");
    await seedQueries();

    console.log("\n✅ Clear and seed process completed successfully!");
  } catch (error) {
    console.error("\n❌ Clear and seed process failed:", error);
    throw error;
  }
};

// If this file is run directly
if (require.main === module) {
  clearAndSeed()
    .then(() => {
      process.exit(0);
    })
    .catch((error) => {
      console.error(error);
      process.exit(1);
    });
}

export default clearAndSeed;

