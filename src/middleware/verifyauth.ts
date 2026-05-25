import { Request, Response, NextFunction } from "express";
import { verifyJwt } from "../config/auth";

export function verifyToken(
  req: Request,
  res: Response,
  next: NextFunction
) {

  try {

    const authHeader =
      req.headers.authorization;

    if (!authHeader) {

      return res.status(401).json({
        message: "No token found"
      });
    }

    const token =
      authHeader.split(" ")[1];

    const decoded =
      verifyJwt(token);

    (req as any).user = decoded;

    next();

  } catch (err) {

    return res.status(401).json({
      message: "Invalid token"
    });
  }
}