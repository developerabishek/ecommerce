import express from "express"
import multer from "multer"
import { categoryModel } from "../models/Category.js"

const categoryRouter = express.Router()

const upload = multer({
    dest:"./uploads/"
})
// productImage must be configured on react
categoryRouter.post("/", upload.single("productImage"), async (req,res)=>{
    !req.body.name && res.status(400).json({response: "name is required"})
    !req.file && res.status(400).json({response: "file is required"})

    const createCategory = new categoryModel({
        name: req.body.name,
        productImage: req.file.filename
    })

    await createCategory.save()
 
    res.status(201).json({response: "category added successfully"})
})

export { categoryRouter } 