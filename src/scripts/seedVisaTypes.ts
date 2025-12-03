import connectDB from "../config/db";
import { VisaType } from "../models/visaType.model";

const defaultVisaTypes = [
  { name: "tourist visa", isActive: true },
  { name: "sticker visa", isActive: true },
  { name: "e-visa", isActive: true },
];

export const seedVisaTypes = async () => {
  try {
    console.log("Starting visa types seeding...");

    // Connect to database
    const mongoURI =
      process.env.MONGODB_URI || "mongodb://localhost:27017/gateway-holidays";
    await connectDB(mongoURI);
    console.log("Connected to database");

    // Check if visa types already exist
    const existingTypes = await VisaType.find({});

    if (existingTypes.length > 0) {
      console.log("Visa types already exist. Skipping seeding.");
      return;
    }

    // Insert default visa types
    const result = await VisaType.insertMany(defaultVisaTypes);

    console.log(
      `Successfully seeded ${result.length} visa types:`,
      result.map((r) => r.name)
    );
  } catch (error) {
    console.error("Error seeding visa types:", error);
    throw error;
  }
};

// If this file is run directly
if (require.main === module) {
  seedVisaTypes()
    .then(() => {
      console.log("Visa types seeding completed successfully");
      process.exit(0);
    })
    .catch((error) => {
      console.error("Visa types seeding failed:", error);
      process.exit(1);
    });
}
