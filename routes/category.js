import express from "express";
import multer from "multer";
import fs from "fs";
import { categoryModel } from "../models/Category.js";

const categoryRouter = express.Router();

if (!fs.existsSync("upload/category")) {
  fs.mkdirSync("upload/category", { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // null stands for error
    cb(null, "upload/category");
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({
  storage: storage,
  limits: {
    // limiting to 2mb of file
    fileSize: 2 * 1024 * 1024,
  },
});

categoryRouter.post("/", upload.single("productImage"), async (req, res) => {
  try {
    if (!req.body.name) {
      return res.status(400).json({ response: "name is required" });
    }

    if (!req.file) {
      return res.status(400).json({ response: "file is required" });
    }

    const createCategory = new categoryModel({
      name: req.body.name,
      productImage: req.file.filename,
    });

    await createCategory.save();

    res.status(201).json({
      response: "category added successfully",
    });

  } catch (error) {
    res.status(500).json({ response: error.message });
  }
});

export { categoryRouter };
