"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const app_1 = __importDefault(require("./app"));
const db_1 = __importDefault(require("./config/db"));
const env_1 = __importDefault(require("./config/env"));
const auth_service_1 = __importDefault(require("./modules/auth/auth.service"));
console.log("env.port checking", env_1.default.port);
// Initialize database connection for Vercel
let isDBConnected = false;
const initializeDB = async () => {
    if (!isDBConnected) {
        try {
            console.log("=== DB INITIALIZATION DEBUG ===");
            console.log("MongoURI exists:", !!env_1.default.mongoURI);
            console.log("MongoURI length:", env_1.default.mongoURI ? env_1.default.mongoURI.length : 0);
            console.log("MongoURI starts with:", env_1.default.mongoURI ? env_1.default.mongoURI.substring(0, 20) + "..." : "empty");
            console.log("NODE_ENV:", env_1.default.nodeEnv);
            console.log("VERCEL:", !!process.env.VERCEL);
            if (!env_1.default.mongoURI) {
                throw new Error("DATABASE_URL environment variable is not set");
            }
            await (0, db_1.default)(env_1.default.mongoURI);
            // Wait for connection to be ready
            await new Promise((resolve) => setTimeout(resolve, 1000));
            // Check if connection is ready
            if (mongoose_1.default.connection.readyState !== 1) {
                throw new Error("Database connection not ready");
            }
            isDBConnected = true;
            console.log("✅ Database connected successfully");
            // Create default admin if not exists
            await auth_service_1.default.createDefaultAdmin();
            console.log("✅ Default admin created/verified");
        }
        catch (error) {
            console.error("❌ Failed to connect to database:", error);
            console.error("Error details:", {
                message: error instanceof Error ? error.message : "Unknown error",
                name: error instanceof Error ? error.name : "Unknown",
                code: error?.code || "Unknown",
            });
            // Don't set isDBConnected = true on error
        }
    }
};
// Initialize DB on every request (for serverless)
app_1.default.use(async (req, res, next) => {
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
        await (0, db_1.default)(env_1.default.mongoURI);
        // Wait a bit to ensure connection is fully established
        await new Promise((resolve) => setTimeout(resolve, 1000));
        // Check if connection is ready
        if (mongoose_1.default.connection.readyState !== 1) {
            throw new Error("Database connection not ready");
        }
        // Create default admin if not exists
        console.log("🔄 Creating default admin...");
        await auth_service_1.default.createDefaultAdmin();
        console.log("✅ Default admin created/verified");
        app_1.default.listen(env_1.default.port, () => {
            console.log(`🚀 Server running on port ${env_1.default.port}`);
        });
    }
    catch (error) {
        console.error("Failed to start server:", error);
    }
};
// Export the app for Vercel serverless functions
exports.default = app_1.default;
// Start server only if not in Vercel environment
// This handles both development and production (e.g., Render)
if (!process.env.VERCEL) {
    startServer();
}
//# sourceMappingURL=index.js.map