import express from "express"
import { UserModel } from "../models/User.js"
import bcrypt from "bcrypt"
import Joi from "joi"
const userRouter = express.Router()

const requestUserSchema = Joi.object({
    username: Joi.string().required().email(),
    password: Joi.string().required().min(8).max(24),
    address: Joi.string().required().min(5)
})

userRouter.post('/', async (req, res) => {
    try {
        const requestBody = req.body
        const validator = requestUserSchema.validate(requestBody)

        if (validator.error) {
            res.status(400).json({ response: validator.error.details[0].message })
        }

        const un = requestBody.username
        const existingUser = await UserModel.findOne({ un })


        if (existingUser) {
            return res.status(409).json({ response: "user exists" })
        } else {
            const createUser = new UserModel({
                username: requestBody.username,
                password: await bcrypt.hash(requestBody.password, 10),
                address: requestBody.address,
            })
            const postResponse = await createUser.save()
            return res.status(201).json({ response: postResponse })
        }
    } catch (error) {
        return res.status(500).json({ response: error.message })
    }
})

export { userRouter }