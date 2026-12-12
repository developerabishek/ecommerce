import jwt from "jsonwebtoken"
const authorizeMiddleware = (req, res, next) => {
    const authorizeHeader = req.headers.authorization
    if(!authorizeHeader || !authorizeHeader.startsWith("Bearer ")){
        return res.status(401).json({message:"Authorization token required"})
    }

    try {
        const token = authorizeHeader.split(" ")[1]
        const authorizedUser = jwt.verify(token, process.env.JWT_SECRET_KEY)
        req.user = authorizedUser
        next()
    } catch (error) {
        return res.status(401).json({message:"Invalid token"})
    }
}

export {authorizeMiddleware}