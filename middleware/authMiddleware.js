const jwt=require("jsonwebtoken");
//this middleware is used to check whether the jwt token is valid or not.if valid go further.



const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;//Reads the Authorization header sent by the client.
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
        message: "Access denied. No token provided."
        });
    }
    // Extract JWT token
    const token = authHeader.split(" ")[1];
    try {

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        req.user = decoded;
        next();

    } catch (error) {
        return res.status(401).json({
        message: "Invalid or expired token"
        });
    }

};

module.exports = authMiddleware;