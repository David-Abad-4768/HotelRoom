import { reply } from "../../utils/reply.js";
import { catchedAsync } from "../../utils/handleErrors/catchedAsync.js";
import ErrorFactory from "../../utils/handleErrors/errors.js";
import passport from "passport";

const loginUser = (req, res, next) => {
  passport.authenticate("local", (err, user) => {
    if (err) {
      return next(err);
    }
    if (!user) {
      return next(
        ErrorFactory.createError(
          "AuthenticationError",
          "Authentication failed",
          401,
        ),
      );
    }
    req.login(user, (loginErr) => {
      if (loginErr) {
        return next(loginErr);
      }
      const cookieOptions = {
        httpOnly: true,
        secure: true,
        sameSite: "Strict",
        maxAge: 24 * 60 * 60 * 1000,
      };

      res.cookie("access_token", user.access_token, cookieOptions);

      reply(res, 200, { message: "Login successful" });
    });
  })(req, res, next);
};

const logoutUser = (req, res) => {
  const cookieOptions = {
    httpOnly: true,
    secure: true,
    sameSite: "Strict",
  };

  res.clearCookie("access_token", cookieOptions);

  reply(res, 200, { message: "Logout successful" });
};

const checkUser = (req, res, next) => {
  passport.authenticate("jwt", { session: false }, (err, user, info) => {
    if (err) {
      return next(err);
    }
    if (!user) {
      return next(
        ErrorFactory.createError(
          "AuthenticationError",
          "User is not authenticated",
          401,
        ),
      );
    }
    req.user = user;
    reply(res, 200, { message: "User is authenticated" });
  })(req, res, next);
};

const authController = {
  loginUser: catchedAsync(loginUser),
  logoutUser: catchedAsync(logoutUser),
  checkUser: catchedAsync(checkUser),
};

export default authController;
