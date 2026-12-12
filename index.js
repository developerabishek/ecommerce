import express from "express"
import { configDotenv } from "dotenv"
import helmet from "helmet"
import morgan from "morgan"
import { connectDatabase } from "./db/config.js"
import { userRouter } from "./routes/user.js"


const app = express()
configDotenv({ quiet: true })

connectDatabase()

app.use(express.json())
app.use(helmet())
app.use(morgan("short"))
app.use('/api/user',userRouter)


app.listen(process.env.PORT, () => console.log(`server running on port ${process.env.PORT}`))
