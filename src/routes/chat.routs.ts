import { Router } from "express";
import { handleChat } from "../controller/chat.controller";
import { handlePatientChat } from "../controller/patient.chat.controller";

const router = Router();

router.post("/", handleChat);
//router.post("/chat-with-context", handlePatientChat);


export default router;