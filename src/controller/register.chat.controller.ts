import { Request, Response } from "express";
import { registerTool } from "../tools/authentication/register.tool";

export const handleRegister = async (
  req: Request,
  res: Response,
  session: any
) => {

  const message = req.body?.message;

  if (!message) {

    return res.json({
      type: "text",
      reply: "Message is required"
    });
  }

  const text = message.trim();

  console.log("REGISTER STEP:", session.step);

  // ================= REGISTER START =================
  if (text.toLowerCase() === "register") {

    session.step = "REGISTER_DETAILS";

    return res.json({
      type: "text",
      reply:
        "👤 Please provide your details in the following format:\n\n" +
        "name, username, email, password, phoneNo, role\n\n" +
        "Example:\n" +
        "John Doe, john123, john@gmail.com, john@123, 9876543210, ROLE_USER"
    });
  }

  // ================= REGISTER PROCESS =================
  if (session.step === "REGISTER_DETAILS") {

    const values = text
      .split(",")
      .map((s: string) => s.trim());

    // ================= VALIDATION =================
    if (values.length !== 6) {

      return res.json({
        type: "text",
        reply:
          "❌ Invalid format.\n\n" +
          "Please provide:\n" +
          "name, username, email, password, phoneNo, role"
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

    // ================= EMAIL VALIDATION =================
    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {

      return res.json({
        type: "text",
        reply: "❌ Invalid email address"
      });
    }

    // ================= PHONE VALIDATION =================
    if (!/^\d{10}$/.test(phoneNo)) {

      return res.json({
        type: "text",
        reply:
          "❌ Phone number must contain 10 digits"
      });
    }

    // ================= ROLE VALIDATION =================
    const allowedRoles = [
      "ROLE_USER",
      "ROLE_CLINIC",
      "ROLE_HOSPITAL",
      "ROLE_DOCTOR"
    ];

    if (!allowedRoles.includes(role)) {

      return res.json({
        type: "text",
        reply:
          "❌ Invalid role.\n\n" +
          "Allowed roles:\n" +
          "- ROLE_USER\n" +
          "- ROLE_CLINIC\n" +
          "- ROLE_HOSPITAL\n" +
          "- ROLE_DOCTOR"
      });
    }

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
        | "ROLE_DOCTOR"
    };

    console.log(
      "REGISTER PAYLOAD:",
      payload
    );

    try {

      const result =
        await registerTool(payload);

      session.step = "IDLE";

      if (result.success) {

        return res.json({
          type: "tool_result",
          action: "REGISTER_SUCCESS",
          success: true,
          reply:
            "✅ Registration successful.\n\n" +
            "You can now login by typing:\n" +
            "'login'"
        });
      }

      return res.json({
        type: "text",
        reply:
          `❌ Registration failed.\n\n${result.message}`
      });

    } catch (err) {

      console.error(
        "REGISTER ERROR:",
        err
      );

      session.step = "IDLE";

      return res.json({
        type: "text",
        reply:
          "⚠️ Server error during registration"
      });
    }
  }

  // ================= DEFAULT =================
  return res.json({
    type: "text",
    reply:
      "👋 Welcome to SwasthVault Chat.\n\n" +
      "Available commands:\n" +
      "- login\n" +
      "- register"
  });
};