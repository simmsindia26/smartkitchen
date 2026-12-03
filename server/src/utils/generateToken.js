import jwt from "jsonwebtoken";

const generateToken = (userId) => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not configured in environment variables");
  }

  const id =
    typeof userId === "object" && userId !== null && userId._id
      ? userId._id.toString()
      : userId && userId.toString
      ? userId.toString()
      : String(userId);

  return jwt.sign(
    { id },
    secret,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    }
  );
};

export default generateToken;
