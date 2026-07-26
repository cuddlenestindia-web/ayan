import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || "0.0.0.0";

app.use(express.json({ limit: "10mb" }));

// Health check route
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    studio: "AYAN WEB STUDIO",
    tagline: "We Build Digital Excellence",
    timestamp: new Date().toISOString(),
  });
});

// AI Scope & Architecture Estimator
app.post("/api/ai-estimator", (req, res) => {
  const { businessName, industry, projectType, targetTimeline, budgetTier } = req.body;

  return res.json({
    success: true,
    isFallback: true,
    scopeSummary: `Bespoke digital architecture plan for ${businessName || "Your Business"} (${industry || "General Industry"}). Focus on ${projectType || "High-Performance Web Platform"}.`,
    architecture: {
      frontend: ["React 19", "Tailwind CSS v4", "Three.js WebGL Engine", "Framer Motion"],
      backend: ["Node.js / Express", "Serverless Microservices", "Redis Caching"],
      database: ["PostgreSQL / Supabase", "Redis Cache Layer"],
      integrations: ["UPI Payments (Razorpay / PhonePe)", "WhatsApp Business API", "GST Invoicing Module"],
    },
    deliverables: [
      "Custom 3D & Responsive Web Interface",
      "Sub-second Core Web Vitals Optimization",
      "Indian Payment & Authentication Gateway Setup",
      "SEO & Localization Architecture",
      "Admin Dashboard & Real-Time Analytics",
    ],
    estimatedDays: targetTimeline || "14 - 21 Days",
    estimatedCostINR: budgetTier || "₹1.5L - ₹3.5L",
    marketROI: "Expected 3.5x increase in conversion rate and 60% reduction in bounce rate with bespoke 3D identity and optimized performance.",
  });
});

// Contact Endpoint
app.post("/api/contact", (req, res) => {
  const { name, email, phone, company, message, service } = req.body;
  if (!name || !email) {
    return res.status(400).json({ success: false, error: "Name and email are required." });
  }

  const refNumber = "AWS-" + Math.floor(100000 + Math.random() * 900000);
  return res.json({
    success: true,
    message: "Thank you for reaching out to Ayan Web Studio. Our principal architect will contact you within 2 hours.",
    referenceNumber: refNumber,
    timestamp: new Date().toISOString(),
  });
});

async function startServer() {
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

  app.listen(PORT, HOST, () => {
    console.log(`🚀 AYAN WEB STUDIO server running at http://${HOST}:${PORT}`);
  });
}

startServer();
