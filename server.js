import express from "express";
import cors from "cors";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import streamifier from "streamifier";

const app = express();
app.use(cors());
app.use(express.json());

cloudinary.config({
  cloud_name: "ddtdcn3g5",
  api_key: "372139599593449",
  api_secret: "lbbVxEGsNeP_UoT74eeFaxYFLl8"
});

const upload = multer({ storage: multer.memoryStorage() });

// upload helper
function uploadToCloudinary(buffer) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "galerie",
        resource_type: "image"
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result.secure_url); // 🔥 AICI e cheia
      }
    );

    streamifier.createReadStream(buffer).pipe(stream);
  });
}

// upload route
app.post("/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const url = await uploadToCloudinary(req.file.buffer);

    // 🔥 IMPORTANT: returnezi URL-ul corect
    res.json({ url });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Upload failed" });
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));