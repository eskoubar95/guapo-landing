import dotenv from "dotenv";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createContact } from "./plunk.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, "..");
dotenv.config({ path: path.join(rootDir, ".env") });
dotenv.config({ path: path.join(rootDir, ".env.local") });

const PORT = process.env.PORT ?? 3000;
const PLUNK_SECRET_KEY = process.env.PLUNK_SECRET_KEY;

const app = express();
app.use(express.json());

app.post("/api/newsletter-signup", async (req, res) => {
  if (!PLUNK_SECRET_KEY) {
    res.status(500).json({ success: false, message: "Newsletter signup is not configured." });
    return;
  }

  const { email, consent } = req.body as { email?: string; consent?: boolean };

  const rawEmail = typeof email === "string" ? email.trim() : "";
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!rawEmail || !emailRegex.test(rawEmail)) {
    res.status(400).json({ success: false, message: "Ugyldig e-mail." });
    return;
  }

  if (consent !== true) {
    res.status(400).json({
      success: false,
      message: "Du skal acceptere at modtage nyhedsbreve.",
    });
    return;
  }

  const result = await createContact(PLUNK_SECRET_KEY, {
    email: rawEmail,
    subscribed: true,
    data: {
      source: "prelaunch",
      consentAt: new Date().toISOString(),
      consentVersion: "1",
    },
  });

  if (!result.success) {
    res.status(502).json({
      success: false,
      message: result.error.message || "Kunne ikke tilmelde. Prøv igen senere.",
    });
    return;
  }

  res.status(200).json({ success: true });
});

const distPath = path.join(__dirname, "..", "dist");
app.use(express.static(distPath));
app.get("*", (_req, res) => {
  res.sendFile(path.join(distPath, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
