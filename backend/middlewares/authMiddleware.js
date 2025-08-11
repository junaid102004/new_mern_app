import asynchandler from "./asynchandler.js";
import jwt from "jsonwebtoken";
import User from "../models/userModels.js";

// Define the auth middleware function


// Define the auth middleware function
const auth = asynchandler(async (req, res, next) => {
  let token;

  // Token extraction logic
  if (req.cookies && req.cookies.jwt) {
    token = req.cookies.jwt;
  }

  // Log the extracted token
  console.log("Token:", token);

  if (token) {
    try {
      // Token verification logic
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // User lookup logic
      const user = await User.findById(decoded.id).select("-password");
    // console.log(user);
      // Log the user found
      // console.log("User found:", user);

      if (!user) {
        res.status(401);
        throw new Error("User not found");
      }
      // Attach user to request object
      // req.user = user;
      console.log(req.user=user);

      // Proceed to next middleware or route handler
      next();
    } catch (err) {
      console.error("Token verification failed:", err);
      res.status(401).json({ message: "Token verification failed" });
    }
  } else {
    res.status(401).json({ message: "No token provided" });
  }
});

// Define the authisAdmin middleware function

// Define the authisAdmin middleware function
const authisAdmin = (req, res, next) => {
  if (req.user && req.user.isAdmin) {
    return next(); // Ensure to return to avoid multiple responses
  }
  return res.status(403).json({ message: "Not authorized as an admin" });
};

// Export the middleware functions
export { auth, authisAdmin };
