import express from "express"
import { configDotenv } from "dotenv"
import helmet from "helmet"
import morgan from "morgan"
import { connectDatabase } from "./db/config.js"
import { userRouter } from "./routes/user.js"
import { authorizeMiddleware } from "./middlewares/authorize.js"
import cookieParser from "cookie-parser"
import { categoryRouter } from "./routes/category.js"

const app = express()
configDotenv({ quiet: true })

connectDatabase()

app.use(express.json())
app.use(cookieParser())
app.use(helmet())
app.use(morgan("common"))

app.use('/api/user',userRouter)

app.get('/api',authorizeMiddleware, async (req,res) => {
    const username = req.user.username
    const id = req.user._id
    res.status(200).json({response: `hello ${username} - ${id}`})
})

app.use('/api/category', categoryRouter)

app.listen(process.env.PORT, () => console.log(`server running on port ${process.env.PORT}`))
