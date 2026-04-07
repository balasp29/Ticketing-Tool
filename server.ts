import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { Resend } from "resend";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post("/api/send-reset-email", async (req, res) => {
    const { email } = req.body;
    
    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    
    if (!resendApiKey) {
      console.warn("RESEND_API_KEY is not set. Simulating email send to:", email);
      // In a real scenario, we'd throw an error, but for this environment, 
      // we'll simulate success and log the "email" to the console.
      return res.json({ 
        success: true, 
        simulated: true,
        message: "Email simulated (RESEND_API_KEY missing). Check server logs." 
      });
    }

    const resend = new Resend(resendApiKey);

    try {
      const { data, error } = await resend.emails.send({
        from: "Sandeza Platform <onboarding@resend.dev>",
        to: [email],
        subject: "Reset Your Sandeza Password",
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; rounded: 10px;">
            <h1 style="color: #002060;">Sandeza Platform</h1>
            <p>You requested a password reset for your account.</p>
            <p>Click the button below to reset your password:</p>
            <a href="${process.env.APP_URL || 'http://localhost:3000'}/reset-password?token=mock-token" 
               style="display: inline-block; padding: 12px 24px; background-color: #e98404; color: white; text-decoration: none; border-radius: 8px; font-weight: bold;">
              Reset Password
            </a>
            <p style="color: #666; font-size: 12px; margin-top: 20px;">If you didn't request this, you can safely ignore this email.</p>
          </div>
        `,
      });

      if (error) {
        return res.status(400).json({ error: error.message });
      }

      res.json({ success: true, data });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
