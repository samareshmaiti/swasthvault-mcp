import { Request, Response, NextFunction } from "express";

export function auditLogger(
  action: string
) {

  return (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {

    const user =
      (req as any).user;

    console.log({
      timestamp: new Date(),
      userId: user?.id,
      email: user?.email,
      action,
      method: req.method,
      endpoint: req.originalUrl,
      ip: req.ip
    });

    next();
  };
}