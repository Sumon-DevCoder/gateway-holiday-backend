import dotenv from "dotenv";
import path from "path";

// Load environment variables
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

// Import and run the seed function
import { seedBlogs } from "./seedBlogs";

seedBlogs()
  .then(() => {
    console.log("\n✅ Blog seeding process completed successfully");
    process.exit(0);
  })
  .catch((error) => {
    console.error("\n❌ Blog seeding process failed:", error);
    process.exit(1);
  });

