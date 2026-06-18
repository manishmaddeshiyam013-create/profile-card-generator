const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.post("/generate-profile", (req, res) => {
  const { name, bio, imageUrl } = req.body;

  if (!name || !bio || !imageUrl) {
    return res.status(400).json({
      message: "All fields are required",
    });
  }

  res.json({
    name: name.trim(),
    bio: bio.trim(),
    imageUrl,
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});