import jwt from "jsonwebtoken";
import { config } from "dotenv";
config();
const SECRET_KEY = process.env.SECRET_KEY;

function createTokenForUser(user) {
  const payload = {
    _id: user._id,
    email: user.emal,
    profileImageURL: user.profileImageURL,
    role: user.role,
  };

  const token = jwt.sign(payload, SECRET_KEY);
  return token;
}

function validateToken(token) {
  const payload = jwt.verify(token, SECRET_KEY);
  return payload;
}

function authorizeUserRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.redirect("/signin");
    }
    if (!allowedRoles.includes(req.user.role)) {
      return res.redirect("/");
    }
    return next();
  };
}

export { createTokenForUser, validateToken, authorizeUserRole };
