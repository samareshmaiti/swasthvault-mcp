import { Request, Response } from "express";
import { registerTool } from "../tools/authentication/register.tool";

const registerSessions = new Map<string, any>();

export const handleRegister = async (req: Request, res: Response) => {

  const message = req.body?.message;

  if (!message) {
    return res.json({
      type: "text",
      reply: "Message is required"
    });
  }

  // Stable session id
  const userId =
    (req.headers["x-session-id"] as string) ||
    req.socket.remoteAddress ||
    "unknown";

  // Initialize session
  if (!registerSessions.has(userId)) {
    registerSessions.set(userId, {
      step: "IDLE"
    });
  }

  const session = registerSessions.get(userId);
  const text = message.trim();

  console.log("REGISTER USER:", userId);
  console.log("REGISTER STEP:", session.step);

  // ================= REGISTER START =================
  if (text.toLowerCase() === "register") {

    session.step = "REGISTER_DETAILS";

    return res.json({
      type: "text",
      reply:
        "👤 Please provide your details in the following format:\n\n" +
        "name,username,email,password,phoneNo,role\n\n" +
        "Example:\n" +
        "John Doe,john123,john@gmail.com,john@123,9876543210,ROLE_USER"
    });
  }

  // ================= REGISTER PROCESS =================
  if (session.step === "REGISTER_DETAILS") {

    const values = text.split(",").map((s: string) => s.trim());

    // FIXED → should be 6
    if (values.length !== 6) {

      return res.json({
        type: "text",
        reply:
          "❌ Invalid format.\n\n" +
          "Please provide:\n" +
          "name,username,email,password,phoneNo,role"
      });
    }

    const [
      name,
      username,
      email,
      password,
      phoneNo,
      role
    ] = values;

    const payload = {
      name,
      username,
      email,
      password,
      phoneNo,
      role: role as
        | "ROLE_USER"
        | "ROLE_CLINIC"
        | "ROLE_HOSPITAL"
    };

    console.log("REGISTER PAYLOAD:", payload);

    try {

      const result = await registerTool(payload);

      session.step = "IDLE";

      if (result.success) {

        return res.json({
          type: "tool_result",
          action: "REGISTER_SUCCESS",
          success: true,
          reply: "✅ Registration successful. You can now login.Goto login page or type login."
        });
      }

      return res.json({
        type: "text",
        reply: `❌ Registration failed. ${result.message}`
      });

    } catch (err) {

      console.error("REGISTER ERROR:", err);

      session.step = "IDLE";

      return res.json({
        type: "text",
        reply: "⚠️ Server error during registration"
      });
    }
  }

  // ================= DEFAULT =================
  return res.json({
    type: "text",
    reply:
      "Hi! Welcome to SwasthVault chat.\n\n" +
      "Available commands:\n" +
      "- login\n" +
      "- register\n" +
      "- reset password"
  });
};