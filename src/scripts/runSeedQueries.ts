import dotenv from "dotenv";
import path from "path";

// Load environment variables
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

// Import and run the seed function
import { seedQueries } from "./seedQueries";

seedQueries()
  .then(() => {
    console.log("\n✅ Query seeding process completed successfully");
    process.exit(0);
  })
  .catch((error) => {
    console.error("\n❌ Query seeding process failed:", error);
    process.exit(1);
  });

