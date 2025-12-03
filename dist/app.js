"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cors_1 = __importDefault(require("cors"));
const express_1 = __importDefault(require("express"));
const express_session_1 = __importDefault(require("express-session"));
const morgan_1 = __importDefault(require("morgan"));
const env_1 = __importDefault(require("./config/env"));
const passport_1 = __importDefault(require("./config/passport"));
const errorHandler_1 = require("./middlewares/errorHandler");
const notFoundHandler_1 = require("./middlewares/notFoundHandler");
const routes_1 = __importDefault(require("./routes"));
const app = (0, express_1.default)();
// CORS Configuration
const allowedOrigins = [
    "https://gateway-holidays-frontend.vercel.app",
    "http://localhost:3000",
    "http://localhost:3001",
];
// Add environment variable origin if present
if (env_1.default.cors.origin) {
    const envOrigins = env_1.default.cors.origin
        .split(",")
        .map((origin) => origin.trim());
    allowedOrigins.push(...envOrigins);
}
app.use((0, cors_1.default)({
    origin: function (origin, callback) {
        // Allow requests with no origin (like mobile apps or curl requests)
        if (!origin)
            return callback(null, true);
        if (allowedOrigins.indexOf(origin) !== -1) {
            callback(null, true);
        }
        else {
            console.log("Blocked by CORS:", origin);
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: [
        "Content-Type",
        "Authorization",
        "authorization",
        "X-Requested-With",
        "Accept",
        "Origin",
    ],
    exposedHeaders: ["Content-Type", "Authorization"],
    preflightContinue: false,
    optionsSuccessStatus: 204,
}));
// Handle preflight requests explicitly
app.options("*", (0, cors_1.default)());
app.use(express_1.default.json());
app.use((0, morgan_1.default)("dev"));
// Session configuration for Passport
app.use((0, express_session_1.default)({
    secret: env_1.default.security.sessionSecret,
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: env_1.default.nodeEnv === "production",
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000, // 24 hours
    },
}));
app.get("/", (_req, res) => res.json({
    message: "Gateway Holidays is running successfully 2.0 🚀",
    status: "active",
}));
// Debug endpoint to check database connection
app.get("/debug/db", async (_req, res) => {
    try {
        const mongoose = require("mongoose");
        const connectionState = mongoose.connection.readyState;
        const states = {
            0: "disconnected",
            1: "connected",
            2: "connecting",
            3: "disconnecting",
        };
        res.json({
            message: "Database Debug Info",
            connectionState: states[connectionState] || "unknown",
            mongoURI: env_1.default.mongoURI ? "Set" : "Not Set",
            mongoURILength: env_1.default.mongoURI ? env_1.default.mongoURI.length : 0,
            nodeEnv: env_1.default.nodeEnv,
            vercel: process.env.VERCEL ? "Yes" : "No",
        });
    }
    catch (error) {
        res.json({
            error: "Debug failed",
            message: error instanceof Error ? error.message : "Unknown error",
        });
    }
});
// Initialize Passport
app.use(passport_1.default.initialize());
app.use(passport_1.default.session());
app.use("/api", routes_1.default);
app.use(notFoundHandler_1.notFoundHandler);
app.use(errorHandler_1.errorHandler);
exports.default = app;
//# sourceMappingURL=app.js.map