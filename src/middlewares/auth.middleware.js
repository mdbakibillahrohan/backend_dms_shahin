const jwt = require("jsonwebtoken");
const { secret } = require("../config/constants");

const authMiddleware = (req, res, next)=>{
    try{
        const token = req.headers.authorization;
        const verifyToken = jwt.verify(token,secret);
        if(!verifyToken){
            return res.json({
                message: "Invalid token"
            })
        }

        next();
    }catch(error){
        res.json({
            message: error?.message
        })
    }
    
}

module.exports = {authMiddleware}