// Express server for the AI Persona demo.
//
// This file connects the browser interface to the Persona Agent.
// It has three main responsibilities:
// 1. serve the files in /public,
// 2. provide Persona data through /api/persona,
// 3. receive interview questions through /api/chat and run the Agent.

// Load environment variables such as OPENAI_API_KEY and OPENAI_MODEL.
import "dotenv/config";

// path and fileURLToPath help us build reliable file-system paths in ES modules.
import path from "node:path";
import { fileURLToPath } from "node:url";

// Express is the web-server framework used in this demo.
import express from "express";

// run() executes an Agent from the OpenAI Agents SDK.
import { run } from "@openai/agents";

// Import both the Persona data and the Agent built from that data.
import { ellaAgent, persona } from "./agent.js";

// The backend must have access to the API key before it can call OpenAI.
// Notice that the key stays on the server and is never sent to the browser.
if (!process.env.OPENAI_API_KEY) {
  console.error("Missing OPENAI_API_KEY.");
  console.error("Create a local .env file and add your OpenAI API key.");
  process.exit(1);
}

// Create the Express application.
const app = express();

// Hosting platforms often provide their own PORT environment variable.
// When running locally, this demo falls back to port 3000.
const port = process.env.PORT || 3000;

// Simple in-memory session history for this local teaching demo. Each browser
// tab sends its own conversationId; histories are kept separate on the server.
const conversations = new Map();
const MAX_TURNS = 20;

// ES modules do not provide __dirname automatically, so we derive it here.
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// publicDir points to the project's /public folder.
const publicDir = path.join(__dirname, "..", "public");

// express.json() allows Express to read JSON request bodies such as
// { "prompt": "What do you think about this product?" }.
app.use(express.json());

// express.static() makes index.html, app.js, style.css, and images available
// to the browser. Visiting http://localhost:3000 therefore opens the UI.
app.use(express.static(publicDir));

// GET /api/persona returns information that the browser is allowed to display.
app.get("/api/persona", (_req, res) => {
  // Object destructuring removes behavior_guidance before sending the profile.
  // This demonstrates that server-side data does not have to be fully exposed
  // to the front end.
  const { behavior_guidance, ...publicPersona } = persona;
  res.json(publicPersona);
});

// POST /api/chat receives one interview question from the browser.
app.post("/api/chat", async (req, res) => {
  // Validate that req.body.prompt exists and is a string.
  // Optional chaining (?.) avoids an error if req.body is missing.
  const prompt = typeof req.body?.prompt === "string" ? req.body.prompt.trim() : "";
  const conversationId = typeof req.body?.conversationId === "string"
    ? req.body.conversationId
    : "";

  if (!prompt) {
    return res.status(400).json({ error: "Prompt cannot be empty." });
  }
  if (!conversationId || conversationId.length > 100) {
    return res.status(400).json({ error: "A valid conversation ID is required." });
  }

  try {
    // Include the prior turns for this browser session in the Agent input.
    const history = conversations.get(conversationId) || [];
    const transcript = history
      .map((turn) => `${turn.role === "user" ? "User" : persona.name}: ${turn.text}`)
      .join("\n\n");
    const agentInput = transcript
      ? `Previous conversation:\n${transcript}\n\nUser: ${prompt}`
      : prompt;
    const result = await run(ellaAgent, agentInput);

    // Save the new pair only after the Agent returns successfully.
    const updatedHistory = [...history, { role: "user", text: prompt }, { role: "assistant", text: result.finalOutput }];
    conversations.set(conversationId, updatedHistory.slice(-MAX_TURNS * 2));

    // Send only the final text response back to the browser as JSON.
    return res.json({ response: result.finalOutput });
  } catch (error) {
    // OpenAI authentication errors are configuration problems, not server bugs.
    // Give the user a specific fix without dumping the SDK stack trace in logs.
    if (error?.status === 401 || error?.code === "invalid_api_key") {
      console.error("OpenAI rejected the API key. Update OPENAI_API_KEY in .env and restart the server.");
      return res.status(502).json({
        error: "OpenAI rejected the API key. Update OPENAI_API_KEY in the project’s .env file with a valid key, then restart npm start.",
      });
    }

    console.error("Agent run failed:", error?.message || error);
    return res.status(500).json({ error: "Agent request failed. Check the server terminal for details." });
  }
});

// Start listening for browser requests.
app.listen(port, () => {
  console.log(`AI Persona web service running at http://localhost:${port}`);
});
