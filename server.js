import express from "express";
import cors from "cors";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import streamifier from "streamifier";

const app = express();
app.use(cors());

cloudinary.config({
  cloud_name: "ddtdcn3g5",
  api_key: "372139599593449",
  api_secret: "lbbVxEGsNeP_UoT74eeFaxYFLl8"
});

const upload = multer({ storage: multer.memoryStorage() });

function uploadToCloudinary(buffer, resource_type) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { resource_type: "auto", folder: "galerie" },
      (err, result) => {
        if (result) resolve(result.secure_url);
        else reject(err);
      }
    );
    streamifier.createReadStream(buffer).pipe(stream);
  });
}

app.post("/upload", upload.single("file"), async (req, res) => {
  try {
    const url = await uploadToCloudinary(req.file.buffer);
    res.json({ url });
  } catch (e) {
    res.status(500).send("error");
  }
});

app.listen(3000, () => console.log("running"));