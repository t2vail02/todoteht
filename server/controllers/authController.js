import { hash, compare } from "bcrypt";
import jwt from "jsonwebtoken";
import { createUser, findUser } from "../models/User.js";
import { ApiError } from "../helper/ApiError.js";

const { sign } = jwt;

export const signup = async (req, res, next) => {
  try {
    const { user } = req.body;
    if (!user || !user.email || !user.password) {
      return next(new ApiError("Email and password are required", 400));
    }
    const passwordHash = await hash(user.password, 10);
    const newUser = await createUser(user.email, passwordHash);
    res.status(201).json({ id: newUser.id, email: newUser.email });
  } catch (error) {
    next(error);
  }
};

export const signin = async (req, res, next) => {
  try {
    const { user } = req.body;
    if (!user || !user.email || !user.password) {
      return next(new ApiError("Email and password are required", 400));
    }

    const dbUser = await findUser(user.email);
    if (!dbUser) {
      return next(new ApiError("User not found!", 400));
    }

    const passwordMatch = await compare(user.password, dbUser.password);
    if (!passwordMatch) {
      return next(new ApiError("Invalid password", 400));
    }

    const token = sign({ user: dbUser.email }, process.env.JWT_SECRET);
    res.status(200).json({
      id: dbUser.id,
      email: dbUser.email,
      token,
    });
  } catch (error) {
    next(error);
  }
};
