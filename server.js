const express = require("express");
const connectDB = require("./config/db");
const Url = require("./models/Url");

const app = express();
connectDB();

app.use(express.json());
app.use("/api/url", require("./routes/urlRoutes"));

// Redirect route
app.get("/:shortId", async (req, res) => {
  try {
    const url = await Url.findOne({ shortId: req.params.shortId });

    if (url) {
      url.clicks++;
      await url.save();
      return res.redirect(url.originalUrl);
    } else {
      return res.status(404).json("URL not found");
    }
  } catch (err) {
    res.status(500).json("Server Error");
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));