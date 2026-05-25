import express from "express";
import { handleRegister } from "../controller/register.chat.controller";
const router = express.Router();

router.post("/chat", async (req, res) => {
  const message = req.body.message?.toLowerCase();

  if (message === "hi" || message === "hello") {
    return res.json({
      reply: "Hello 👋 Welcome to Swasth Vault. Do you want to login or register?",
    });
  }

  if (message.includes("login")) {
    return res.json({
      reply: "Please provide email and password to login.",
    });
  }

  if (message.includes("register")) {
    return res.json({
      reply: "Please provide name, email, password, phone number and role.",
    });
  }

  return res.json({
    reply: "Sorry, I didn't understand. Please say login or register.",
  });
});
router.post("/register", handleRegister);

export default router;