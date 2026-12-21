import { validateToken } from "../services/authentication.js";

function checkForAuthenticationCookie(cookieName) {
  return (req, res, next) => {
    const tokenCookieValue = req.cookies?.[cookieName];
    if (!tokenCookieValue) {
      return next();
    }

    try {
      const userPayload = validateToken(tokenCookieValue);
      req.user = userPayload;
    } catch (error) {
      // Invalid/expired token: user should be cosidered as guest
    }
    return next();
  };
}

export default checkForAuthenticationCookie;
