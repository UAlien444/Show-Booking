import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/db.js";
import clerkWebhooks from "./controllers/clerkWebhooks.js";
import { clerkMiddleware } from "@clerk/express";

import { serve } from "inngest/express";

import { inngest, functions } from "./inngest/index.js";

const app = express();

const port = process.env.PORT || 5000;

await connectDB();

// Middlewares

app.use(express.json());
app.use(cors());

app.use("/api/inngest", serve({ client: inngest, functions }));

// Routes

app.use("/api/webhooks", clerkWebhooks);

app.get("/", (req, res) => {
  res.send("Server Is Live  . . .");
});

// Others

app.listen(port, () => {
  console.log("Server Listening  to port " + port);
});
