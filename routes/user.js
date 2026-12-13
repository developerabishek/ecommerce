// contains login, register and logout functionality
import express from "express"
import { UserModel } from "../models/User.js"
import bcrypt from "bcrypt"
import Joi from "joi"
import jwt from "jsonwebtoken"

const userRouter = express.Router()

const requestUserSchema = Joi.object({
    username: Joi.string().required().email(),
    password: Joi.string().required().min(8).max(24),
    address: Joi.string().required().min(5)
})

userRouter.post('/register', async (req, res) => {
    try {
        const requestBody = req.body
        const validator = requestUserSchema.validate(requestBody)

        if (validator.error) {
            return res.status(400).json({ response: validator.error.details[0].message })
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
            await createUser.save()
            const token = jwt.sign({_id: createUser._id, username: createUser.username}, process.env.JWT_SECRET_KEY, { expiresIn:"1d" })

            res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: "strict",
            maxAge: 24 * 60 * 60 * 1000
            })

            return res.status(201).json({ response: "user created successfully" })
        }
    } catch (error) {
        return res.status(500).json({ response: error.message })
    }
})

const loginUserSchema = Joi.object({
    username: Joi.string().required().email(),
    password: Joi.string().required().min(8).max(24)
})

userRouter.post('/login', async (req,res)=>{
    const requestBody = req.body
    const validator = loginUserSchema.validate(requestBody)
    if(validator.error){
        return res.status(401).json({response: validator.error.details[0].message})
    }
    const matchedCredentials = await UserModel.findOne({username: requestBody.username})
    if(!matchedCredentials){
        return res.status(401).json({response:"invalid credentials"})
    }else{
        const validPassword = await bcrypt.compare(requestBody.password, matchedCredentials.password)
        if(!validPassword){
            return res.status(401).json({response:"invalid credentials"})
        }
        const token = jwt.sign({_id: matchedCredentials._id, username: matchedCredentials.username}, process.env.JWT_SECRET_KEY, { expiresIn:"1d" })
        // Added below code before return res.send in register and login
        res.cookie("token", token, {
            httpOnly: true,
            secure:true,
            sameSite: "strict",
            maxAge: 24 * 60 * 60 * 1000
        })
        return res.status(200).json({ response: "user logged in" })
    }
})

userRouter.post('/logout', (req,res)=>{
    res.clearCookie("token", {
        httpOnly: true,
        sameSite: "strict"
    })

    res.status(200).json({response:"user logged out "})
})
export { userRouter }