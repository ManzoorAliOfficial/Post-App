const express = require("express");
const uploadFile = require("./services/storage.services");
const postModel = require("./models/post.model")
const multer = require("multer");
const cors = require("cors");
const app = express();
app.use(express.json());
app.use(cors());

const upload = multer({
  storage: multer.memoryStorage(),
});
app.post("/create-post", upload.single("image"), async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: "Image is required" });
    }
    const result = await uploadFile(req.file.buffer);
    const post = await postModel.create({
        image: result.url,
        caption: req.body.caption
    });

    return res.status(201).json({
        message: "Post created successfully",
        image: post.image,
        post
    });
});

app.get("/posts", async (req, res) => {
    const posts = await postModel.find().sort({ _id: -1 });

    return res.status(200).json({
        message: "Posts fetched successfully",
        posts
    });
});
module.exports = app;
