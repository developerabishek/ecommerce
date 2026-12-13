import jwt from "jsonwebtoken"
const authorizeMiddleware = (req, res, next) => {
    try {
        const token = req.cookies.token

        !token && res.status(401).json({message: "Authentication required. Please login."})

        const authorizedUser = jwt.verify(token,process.env.JWT_SECRET_KEY)
        req.user = authorizedUser
        next()
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        })
    }
}

export { authorizeMiddleware }
