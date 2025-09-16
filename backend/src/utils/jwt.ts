import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET ?? "your_jwt_secret";

export const generateToken = (userId: string) => {
  return jwt.sign({ id: userId }, JWT_SECRET, { expiresIn: "1d" });
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, JWT_SECRET);
};
