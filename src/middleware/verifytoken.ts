import jwt from "jsonwebtoken";
import { ENV } from "../config/environments";

export function verifyToken(token: string) {

  if (!token) {
    throw new Error("No token found");
  }

  try {
    return jwt.verify(token, ENV.jwt_auth);
  } catch (err) {
    throw new Error("Invalid token");
  }
}