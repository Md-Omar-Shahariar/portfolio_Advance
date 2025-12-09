import { Router } from "express";
import jwt from "jsonwebtoken";
import { OAuth2Client } from "google-auth-library";
import User from "../models/User";
import { verifyFirebaseIdToken } from "../lib/firebase";

const router = Router();
const googleClientId = process.env.GOOGLE_CLIENT_ID;
const jwtSecret = process.env.JWT_SECRET;
const client = new OAuth2Client(googleClientId);

const adminEmails = (process.env.ADMIN_EMAILS || "")
  .split(",")
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);

router.post("/google", async (req, res) => {
  if (!jwtSecret || !googleClientId) {
    return res.status(500).json({ message: "Auth not configured" });
  }

  const { idToken } = req.body;
  if (!idToken) {
    return res.status(400).json({ message: "Missing idToken" });
  }

  try {
    const ticket = await client.verifyIdToken({
      idToken,
      audience: googleClientId,
    });

    const payload = ticket.getPayload();
    if (!payload?.sub || !payload.email) {
      return res.status(400).json({ message: "Invalid Google token" });
    }

    const isAdmin = adminEmails.includes(payload.email.toLowerCase());
    const user = await User.findOneAndUpdate(
      { googleId: payload.sub },
      {
        googleId: payload.sub,
        email: payload.email,
        name: payload.name,
        picture: payload.picture,
        role: isAdmin ? "admin" : "user",
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    const token = jwt.sign({ sub: user._id.toString(), role: user.role }, jwtSecret, { expiresIn: "7d" });
    res.json({ token, user });
  } catch (err) {
    console.error("Google auth failed", err);
    res.status(401).json({ message: "Google authentication failed" });
  }
});

router.post("/firebase", async (req, res) => {
  if (!jwtSecret) {
    return res.status(500).json({ message: "Auth not configured" });
  }
  const { idToken } = req.body;
  if (!idToken) return res.status(400).json({ message: "Missing idToken" });

  try {
    const decoded = await verifyFirebaseIdToken(idToken);
    const isAdmin = adminEmails.includes((decoded.email || "").toLowerCase());
    const user = await User.findOneAndUpdate(
      { googleId: decoded.uid },
      {
        googleId: decoded.uid,
        email: decoded.email,
        name: decoded.name,
        picture: decoded.picture,
        role: isAdmin ? "admin" : "user",
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    const token = jwt.sign({ sub: user._id.toString(), role: user.role }, jwtSecret, { expiresIn: "7d" });
    res.json({ token, user });
  } catch (err) {
    console.error("Firebase auth failed", err);
    res.status(401).json({ message: "Firebase authentication failed" });
  }
});

export default router;
