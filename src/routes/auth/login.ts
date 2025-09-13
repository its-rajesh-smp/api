import { User } from "@/models";
import { compareHash, createHash, createJWTToken } from "@/utils";
import { LoginSchema } from "@/validators";
import { Request, Response } from "express";

export const login = async (
  req: Request<{}, {}, LoginSchema>,
  res: Response
) => {
  const { email, password } = req.body;

  const user = await User.findOne({
    email,
  });

  if (!user) {
    return res.error("No user found with this email", 404);
  }

  const isPasswordMatch = await compareHash(password, user.password);
  if (!isPasswordMatch) {
    return res.error("Wrong password");
  }

  const accessToken = createJWTToken({
    id: user.id,
    email: user.email,
  });

  const resPayload = {
    ...user,
    accessToken,
  };

  return res.success(resPayload, "User logged in successfully");
};
