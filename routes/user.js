import express from "express"
import { UserModel } from "../models/User.js"

const userRouter = express.Router()

userRouter.post('/', async (req, res) => {
    try {
        const { username, password, address } = req.body
        const existingUser = UserModel.find({ username })
        if (existingUser) {
            return res.status(200).json({ response: "user exists" })
        } else {
            const createUser = new UserModel({
                username,
                password,
                address,
            })
            const postResponse = await createUser.save()
            return res.status(201).json({ response: postResponse })
        }
    } catch (error) {
        return res.status(404).json({ response: error })
    }
})

export { userRouter }