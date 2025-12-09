import { Router } from "express";
import Profile from "../models/Profile";
import Skill from "../models/Skill";
import Section from "../models/Section";
import BlogPost from "../models/BlogPost";
import { requireAdmin, requireAuth } from "../middleware/auth";

const router = Router();

// Profile
router.get("/profile", async (_req, res) => {
  const profile = await Profile.findOne();
  res.json(profile || {});
});

router.put("/profile", requireAuth, requireAdmin, async (req, res) => {
  const profile = await Profile.findOneAndUpdate({}, req.body, { upsert: true, new: true, setDefaultsOnInsert: true });
  res.json(profile);
});

// Skills
router.get("/skills", async (_req, res) => {
  const skills = await Skill.find().sort({ order: 1, createdAt: -1 });
  res.json(skills);
});

router.post("/skills", requireAuth, requireAdmin, async (req, res) => {
  const skill = await Skill.create(req.body);
  res.status(201).json(skill);
});

router.put("/skills/:id", requireAuth, requireAdmin, async (req, res) => {
  const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!skill) return res.status(404).json({ message: "Skill not found" });
  res.json(skill);
});

router.delete("/skills/:id", requireAuth, requireAdmin, async (req, res) => {
  const skill = await Skill.findByIdAndDelete(req.params.id);
  if (!skill) return res.status(404).json({ message: "Skill not found" });
  res.json({ success: true });
});

// Sections
router.get("/sections", async (_req, res) => {
  const sections = await Section.find().sort({ order: 1 });
  res.json(sections);
});

router.post("/sections", requireAuth, requireAdmin, async (req, res) => {
  const section = await Section.create(req.body);
  res.status(201).json(section);
});

router.put("/sections/:id", requireAuth, requireAdmin, async (req, res) => {
  const section = await Section.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!section) return res.status(404).json({ message: "Section not found" });
  res.json(section);
});

router.delete("/sections/:id", requireAuth, requireAdmin, async (req, res) => {
  const section = await Section.findByIdAndDelete(req.params.id);
  if (!section) return res.status(404).json({ message: "Section not found" });
  res.json({ success: true });
});

// Blog
router.get("/blog", async (_req, res) => {
  const posts = await BlogPost.find({ published: true }).sort({ createdAt: -1 });
  res.json(posts);
});

router.get("/blog/:slug", async (req, res) => {
  const post = await BlogPost.findOne({ slug: req.params.slug });
  if (!post) return res.status(404).json({ message: "Not found" });
  res.json(post);
});

router.post("/blog", requireAuth, requireAdmin, async (req, res) => {
  const post = await BlogPost.create(req.body);
  res.status(201).json(post);
});

router.put("/blog/:id", requireAuth, requireAdmin, async (req, res) => {
  const post = await BlogPost.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!post) return res.status(404).json({ message: "Not found" });
  res.json(post);
});

router.delete("/blog/:id", requireAuth, requireAdmin, async (req, res) => {
  const post = await BlogPost.findByIdAndDelete(req.params.id);
  if (!post) return res.status(404).json({ message: "Not found" });
  res.json({ success: true });
});

export default router;
