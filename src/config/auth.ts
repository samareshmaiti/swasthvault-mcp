import jwt from "jsonwebtoken";
import { ENV } from "../config/environments";

export function generateToken(payload: any) {

  return jwt.sign(
    payload,
    ENV.jwt_auth||"",
    {
      expiresIn: "1d"
    }
  );
}

export function verifyJwt(token: string) {

  return jwt.verify(
    token,
    ENV.jwt_auth || ""
  );
}