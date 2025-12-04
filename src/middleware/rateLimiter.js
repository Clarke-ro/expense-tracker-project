import rateLimiter from "../config/upstash.js";
import "dotenv/config";

const rateLimitMiddleware = async (req, res, next) => {
  try {
    const { success } = await rateLimiter.limit(req.ip);    
    if (!success) {
      return res.status(429).json({ message: "Too many requests. Please try again later." });
    }   
    next();
  } catch (error) {
    console.error("Rate limiting error:", error);
    res.status(500).json({ message: "Internal server error." });
  } 
};
export default rateLimitMiddleware;