const userModel = require("../models/user.model");
const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken");
const redis = require("../config/redis");

/**
 * @name registerUserController
 * @description expects username , email and password to register a user
 */
async function registerUserController(req, res) {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({
      message: "Please provide username , email and password",
    });
  }

  const isUserExist = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  if (isUserExist) {
    return res.status(400).json({
      message: "Account already exist with this username or email",
    });
  }

  const hash = await bcryptjs.hash(password, 10);

  const user = await userModel.create({
    username,
    email,
    password: hash,
  });

  const token = jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );

  const isProduction = process.env.NODE_ENV === "production";

  res.cookie("token", token, {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000, // match your JWT expiry
  });

  res.status(201).json({
    message: "user created ",
    user: {
      id: user._id,
      userName: user.username,
      email: user.email,
    },
  });
}

/**
 * @name loginUserController
 * @description login a user
 */
async function loginUserController(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "please provide email and password",
    });
  }

  const user = await userModel.findOne({ email });

  if (!user) {
    return res.status(400).json({
      message: "invalid email or password",
    });
  }

  const isValidPassword = await bcryptjs.compare(password, user.password);

  if (!isValidPassword) {
    return res.status(400).json({
      message: "password invalid",
    });
  }

  const token = jwt.sign(
    { id: user._id, userName: user.userName },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );

  const isProduction = process.env.NODE_ENV === "production";

  res.cookie("token", token, {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000, // match your JWT expiry
  });

  res.status(200).json({
    message: "user logged in successfully",
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
  });
}

/**
 * @name logoutUserController
 * @description logout the user
 */
async function logoutUserController(req, res) {
  const token = req.cookies.token;

  if (token) {
    const decoded = jwt.decode(token);

    if (decoded && decoded.exp) {
      const currentTime = Math.floor(Date.now() / 1000);
      const remainingSeconds = decoded.exp - currentTime;
      if (remainingSeconds > 0) {
        await redis.set(`blacklist:${token}`, "true", "EX", remainingSeconds);
      }
    }
  }

  const isProduction = process.env.NODE_ENV === "production";

  res.clearCookie("token", {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
  });

  res.status(200).json({
    message: "user logged out successfully",
  });
}

/**
 * @name getMeUserController
 * @description get user details
 */
async function getMeUserController(req, res) {
  const user = await userModel.findById(req.user.id);

  res.status(200).json({
    message: "user details fetched successfully",
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
  });
}

module.exports = {
  registerUserController,
  loginUserController,
  logoutUserController,
  getMeUserController,
};
