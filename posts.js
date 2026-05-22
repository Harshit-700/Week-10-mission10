const express = require("express");
const router = express.Router();
const Post = require("./Post");


router.post("/", async (req, res) => {
  try {
    const { title, content } = req.body;  
    const post = await Post.create({ title, content });
    res.status(201).json({
      success: true,
      message: "Post created successfully",
      data: post,
    });
  } catch (error) {
    
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, errors: messages });
    }
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
});
router.get("/", async (req, res) => {
  try {    
    const posts = await Post.find().sort({ createdAt: -1 }).lean();
    res.status(200).json({
      success: true,
      count: posts.length,
      data: posts,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
});
router.delete("/:id", async (req, res) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) {
      return res.status(404).json({ success: false, message: "Post not found" });
    }
    res.status(200).json({
      success: true,
      message: "Post deleted successfully",
      data: post,
    });
  } catch (error) {    
    if (error.name === "CastError") {
      return res.status(400).json({ success: false, message: "Invalid post ID format" });
    }
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
});
module.exports = router;
