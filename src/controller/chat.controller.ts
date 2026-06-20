import { Request, Response } from "express";
import { loginTool } from "../tools/authentication/login.tool";
import { handleRegister } from "./register.chat.controller";
import { openai } from "../config/openai";
import { handlePatientChat } from "./patient.chat.controller";

const sessions = new Map<string, any>();

export const handleChat = async (
  req: Request,
  res: Response
) => {

  try {
    

    const message = req.body?.message;
    const context= req.body?.context || {};
    console.log("context",context);
    if(context=="patient"){
      return handlePatientChat(req,res,context);
    }

    // ================= WELCOME =================
if (!message || message.trim() === "") {

  return res.json({
    type: "text",
    reply:
      "👋 Welcome to SwasthVault Chat.\n\n" +
      "Please let me know how I can help you today.\n\n" +
      "You can:\n" +
      "- ask health questions\n" +
      "- chat with AI assistant"
  });
}

    // ================= SESSION =================
    const userId =
      (req.headers["x-session-id"] as string) ||
      (req.headers["authorization"] as string) ||
      req.socket.remoteAddress ||
      "unknown";

    if (!sessions.has(userId)) {

      sessions.set(userId, {
        step: "IDLE",
        username: ""
      });
    }

    const session = sessions.get(userId);
    

    const text = message.trim();

    console.log("USER:", userId);
    console.log("STEP:", session.step);

    // ================= LOGIN START =================
    if (text.toLowerCase() === "login") {

      session.step = "USERNAME";

      return res.json({
        type: "text",
        reply: "👤 Please enter your username"
      });
    }

    // ================= USERNAME STEP =================
    if (session.step === "USERNAME") {

      session.username = text;

      session.step = "PASSWORD";

      return res.json({
        type: "text",
        reply: "🔒 Please enter your password"
      });
    }

    // ================= PASSWORD STEP =================
    if (session.step === "PASSWORD") {

      const payload = {
        username: session.username,
        password: text
      };

      const result = await loginTool(payload);

      session.step = "IDLE";

      if (result.success) {

        return res.json({
          type: "tool_result",
          action: "LOGIN_SUCCESS",
          success: true,
          reply: "✅ Login successful",
          token: result.data.token,
          user: result.data.user
        });
      }

      return res.json({
        type: "text",
        reply:
          "❌ Invalid username or password. Try again by typing 'login'"
      });
    }

    // ================= REGISTER =================
    if (
      text.toLowerCase() === "register" ||
      session.step === "REGISTER_DETAILS"
    ) {

      return handleRegister(req, res,session);
    }
    

    // ================= OPENAI CHAT =================
    const completion =
  await openai.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "system",
        content: "You are SwasthVault AI assistant"
      },
      {
        role: "user",
        content: message
      }
    ]
  });

return res.json({
  type: "ai",
  reply: completion.choices[0].message.content
});
  } catch (err) {

    console.error("CHAT ERROR:", err);

    return res.json({
      type: "text",
      reply: "⚠️ Server error during chat processing"
    });
  }
}
