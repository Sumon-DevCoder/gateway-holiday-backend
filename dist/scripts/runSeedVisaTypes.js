"use strict";
const { execSync } = require("child_process");
const path = require("path");
try {
    console.log("Running visa types seeding...");
    // Run the TypeScript file directly with ts-node
    execSync("npx ts-node src/scripts/seedVisaTypes.ts", {
        cwd: path.join(__dirname, ".."),
        stdio: "inherit",
    });
    console.log("Visa types seeding completed successfully!");
}
catch (error) {
    console.error("Error running visa types seeding:", error.message);
    process.exit(1);
}
//# sourceMappingURL=runSeedVisaTypes.js.map