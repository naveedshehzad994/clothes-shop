import jwt from "jsonwebtoken";
import config from "../Config/Config.js";
const requireAuth = (req, res, next) => {
  // Get the cookie
  const token = req.cookies.jwt;
  // Check the token is present or not
  // if yes then verify the token that is valid or not
  if (token) {
    // verify the tokens that is valid or not
    const decode = jwt.verify(token, config.JWT_SECRET);
    // If token is valid
    if (decode) {
      
      next();
      // if token is not valid
    } else {
      res.json({ success: false });
    }
    // if the Token is not present
  } else {
    res.json({ success: false });
  }
};

export default requireAuth;
