import cors from "cors";
import express from "express";
import session from "express-session";
import morgan from "morgan";
import config from "./config/env";
import passport from "./config/passport";
import { errorHandler } from "./middlewares/errorHandler";
import { notFoundHandler } from "./middlewares/notFoundHandler";
import routes from "./routes";

const app = express();

// CORS Configuration
const allowedOrigins = [
  "https://gateway-holidays-frontend.vercel.app",
  "http://localhost:3000",
  "http://localhost:3001",
];

// Add environment variable origin if present
if (config.cors.origin) {
  const envOrigins = config.cors.origin
    .split(",")
    .map((origin) => origin.trim());
  allowedOrigins.push(...envOrigins);
}

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (like mobile apps or curl requests)
      if (!origin) return callback(null, true);

      if (allowedOrigins.indexOf(origin) !== -1) {
        callback(null, true);
      } else {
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
  })
);

// Handle preflight requests explicitly
app.options("*", cors());
app.use(express.json());
app.use(morgan("dev"));

// Session configuration for Passport
app.use(
  session({
    secret: config.security.sessionSecret,
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: config.nodeEnv === "production",
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
    },
  })
);

app.get("/", (_req, res) =>
  res.json({
    message: "Gateway Holidays is running successfully 2.0 🚀",
    status: "active",
  })
);

// Debug endpoint to check database connection
app.get("/debug/db", async (_req, res) => {
  try {
    const mongoose = require("mongoose");
    const connectionState = mongoose.connection.readyState;
    const states: Record<number, string> = {
      0: "disconnected",
      1: "connected",
      2: "connecting",
      3: "disconnecting",
    };

    res.json({
      message: "Database Debug Info",
      connectionState: states[connectionState] || "unknown",
      mongoURI: config.mongoURI ? "Set" : "Not Set",
      mongoURILength: config.mongoURI ? config.mongoURI.length : 0,
      nodeEnv: config.nodeEnv,
      vercel: process.env.VERCEL ? "Yes" : "No",
    });
  } catch (error) {
    res.json({
      error: "Debug failed",
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
});

// Initialize Passport
app.use(passport.initialize());
app.use(passport.session());

app.use("/api", routes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
