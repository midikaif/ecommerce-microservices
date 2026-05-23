import dotenv from "dotenv";

import app from "./src/app";
import connectDB from "./src/db/db";

dotenv.config();

const PORT = process.env.PORT || 3000;

// Catch synchronous errors that happen outside of express
process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception! Shutting down...");
  console.error(err.stack);
  process.exit(1);
});

const startServer = async () => {
  try {
    // Always await the database connection before starting the server
    await connectDB();

    const server = app.listen(PORT, () => {
      console.log(`Auth service is running on http://localhost:${PORT}`);
    });


    // Handle asynchronous promise rejections globally
    process.on("unhandledRejection", (err: Error) => {
      console.error("Unhandled Rejection! Shutting down...");
      console.error(err.stack);
      server.close(() => {
        process.exit(1);
      });
    });

    // 3. Graceful Shutdown Signals (Cloud & Local)
    const gracefulShutdown = (signal: string) => {
      console.log(`\n👋 ${signal} RECEIVED. Shutting down gracefully...`);
      if (server) {
        server.close(() => {
          console.log("💥 Process terminated!");
          process.exit(0); // 0 means deliberate, successful shutdown
        });
      } else {
        process.exit(0);
      }
    };

    // Gracefully shutdown for cloud deployments (Docker, Kubernetes)
    process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
    process.on("SIGINT", () => gracefulShutdown("SIGINT")); // Handles Ctrl+C

  } catch (err) {
    console.error("Error starting server:", err);
    process.exit(1);
  }
};


startServer();
