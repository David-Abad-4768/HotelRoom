import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Strategy as JWTStrategy, ExtractJwt } from "passport-jwt";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { SECRET_JWT_KEY } from "../../../config/config.js";
import ErrorFactory from "../../../utils/handleErrors/errors.js";
import { User } from "../../../domain/models/index.js";

const cookieExtractor = (req) => {
  if (req && req.cookies) {
    return req.cookies["access_token"];
  }
  return null;
};

passport.use(
  new LocalStrategy(
    {
      usernameField: "username",
      passwordField: "password",
    },
    async (username, password, done) => {
      try {
        const user = await User.findOne({ username });

        if (!user) {
          return done(
            ErrorFactory.createError("NotFoundError", "User not found", 404),
            false,
          );
        }

        const match = await bcrypt.compare(password, user.password);

        if (!match) {
          return done(
            ErrorFactory.createError(
              "AuthenticationError",
              "Authentication failed",
              401,
            ),
            false,
          );
        }

        const access_token = jwt.sign(
          {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
          },
          SECRET_JWT_KEY,
          { expiresIn: "24h" },
        );

        return done(null, { id: user._id, access_token });
      } catch (error) {
        return done(error);
      }
    },
  ),
);

passport.use(
  new JWTStrategy(
    {
      jwtFromRequest: ExtractJwt.fromExtractors([cookieExtractor]),
      secretOrKey: SECRET_JWT_KEY,
    },
    async (jwtPayload, done) => {
      try {
        const user = await User.findById(jwtPayload.id);

        if (!user) {
          return done(null, false);
        }

        return done(null, {
          id: user._id,
          username: user.username,
          role: user.role,
        });
      } catch (error) {
        return done(error, false);
      }
    },
  ),
);

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (error) {
    done(error);
  }
});

export default passport;
