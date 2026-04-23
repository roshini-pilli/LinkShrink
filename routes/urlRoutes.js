const express = require("express");
const shortid = require("shortid");
const Url = require("../models/Url");

const router = express.Router();

// Create short URL
router.post("/shorten", async (req, res) => {
  const { originalUrl } = req.body;

  try {
    const shortId = shortid.generate();

    const newUrl = new Url({
      originalUrl,
      shortId
    });

    await newUrl.save();

    res.json({
      shortUrl: `http://localhost:5000/${shortId}`
    });

  } catch (err) {
    res.status(500).json("Server Error");
  }
});

router.get("/stats/:shortId", async (req, res) => {
  const url = await Url.findOne({ shortId: req.params.shortId });

  if (!url) return res.status(404).json("Not found");

  res.json({
    originalUrl: url.originalUrl,
    clicks: url.clicks,
    createdAt: url.createdAt
  });
});

module.exports = router;

