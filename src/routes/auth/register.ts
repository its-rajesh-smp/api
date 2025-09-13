import { User } from "@/models";
import { createHash, createJWTToken } from "@/utils";
import { RegisterSchema } from "@/validators";
import { Request, Response } from "express";

export const register = async (
  req: Request<{}, {}, RegisterSchema>,
  res: Response
) => {
  const { email, password } = req.body;

  const existingUser = await User.findOne({
    email,
  });

  if (existingUser) {
    return res.error("User already exists", 400);
  }

  const hash = await createHash(password);

  const user = await User.create({ ...req.body, password: hash });

  const accessToken = createJWTToken({
    id: user.id,
    email: user.email,
  });

  const resPayload = {
    ...user,
    accessToken,
  };

  return res.success(resPayload, "User created successfully");
};
