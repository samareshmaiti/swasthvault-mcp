import { Request, Response } from "express";
import { openai } from "../../src/config/openai";
import { patientTool } from "../tools/patient/patient.tool";
import { addMedicineTool } from "../tools/patient/add.medicine.tool";

const sessions = new Map<string, any>();

export const handlePatientChat = async (
req: Request,
res: Response,
context: string
) => {

try {

    const message = req.body?.message || "";

    const text =
    (message || "")
        .trim()
        .toLowerCase();

    console.log(
    "context in patient controller",
    context
    );

    console.log("body", req.body);

    console.log(
    "headers",
    req.headers.authorization
    );

    // ==================================================
    // TOKEN
    // ==================================================

    const authHeader =
    req.headers.authorization || "";

    const token =
    authHeader.trim();

    // ==================================================
    // SESSION
    // ==================================================

    const userId =authHeader ||req.socket.remoteAddress || "unknown";

    if (!sessions.has(userId)) {

    sessions.set(userId, {

        step: "IDLE",

        medicine: {}
    });
    }

    const session =
    sessions.get(userId);

    // ==================================================
    // GREETING / WELCOME
    // ==================================================

    const greetings = [
    "",
    "hi",
    "hello",
    "hey"
    ];

    if (greetings.includes(text)) {

    return res.json({

        type: "patient_dashboard",

        reply:
        "👋 Welcome to Patient Dashboard",

        suggestions: [
        "Show my medicines",
        "Add medicine",
        "Show my appointments",
        "Show my reports",
        "Analyze my health report"
        ]
    });
    }

    // ==================================================
    // ADD MEDICINE START
    // ==================================================

    if (
    text.includes("add medicine")
    ) {

    session.step =
        "ADD_MEDICINE_NAME";

    session.medicine = {};

    return res.json({

        type: "text",

        reply:
        "💊 Please enter medicine name"
    });
    }

    // ==================================================
    // MEDICINE NAME
    // ==================================================

    if (
    session.step ===
    "ADD_MEDICINE_NAME"
    ) {

    session.medicine
        .medicineName = message;

    session.step =
        "ADD_MEDICINE_DOSE";

    return res.json({

        type: "text",

        reply:
        "💉 Please enter dose"
    });
    }

    // ==================================================
    // MEDICINE DOSE
    // ==================================================

    if (
    session.step ===
    "ADD_MEDICINE_DOSE"
    ) {

    session.medicine.dose =
        message;

    session.step =
        "ADD_MEDICINE_START";

    return res.json({

        type: "text",

        reply:
        "📅 Please enter start date (YYYY-MM-DD)"
    });
    }

    // ==================================================
    // START DATE
    // ==================================================

    if (
    session.step ===
    "ADD_MEDICINE_START"
    ) {

    session.medicine.startDate =
        message;

    session.step =
        "ADD_MEDICINE_END";

    return res.json({

        type: "text",

        reply:
        "📅 Please enter end date (YYYY-MM-DD)"
    });
    }

    // ==================================================
    // END DATE + SAVE
    // ==================================================

    if (
    session.step ===
    "ADD_MEDICINE_END"
    ) {

    session.medicine.endDate =
        message;

    console.log(
        "FINAL MEDICINE:",
        session.medicine
    );

    const result =
        await addMedicineTool({
        medicineId:
            crypto.randomUUID(),

        medicineName:
            session.medicine
            .medicineName,

        dose:
            session.medicine
            .dose,

        startDate:
            session.medicine
            .startDate,

        endDate:
            session.medicine
            .endDate,

        token
        });

    session.step = "IDLE";

    session.medicine = {};

    if (!result.success) {

        return res.json({

        type: "error",

        reply:
            result.message
        });
    }

    return res.json({

        type: "text",

        reply:
        "✅ Medicine added successfully"
    });
    }

    // ==================================================
    // MEDICINES
    // ==================================================

    if (
    text.includes("medicine")
    ) {

    console.log(
        "Fetching medicines for token:",
        token
    );

    const result =
        await patientTool({

        action:
            "GET_MEDICINES",

        token
        });

    if (!result.success) {

        return res.json({

        type: "error",

        reply:
            result.message
        });
    }

    return res.json({

        type: "medicine",

        reply:
        result.data
    });
    }

    // ==================================================
    // APPOINTMENTS
    // ==================================================

    if (
    text.includes("appointment")
    ) {

    console.log(
        "Fetching appointments for token:",
        token
    );

    const result =
        await patientTool({

        action:
            "GET_APPOINTMENTS",

        token
        });

    return res.json({

        type: "appointments",

        reply:
        result.data
    });
    }

    // ==================================================
    // HEALTH ANALYSIS
    // ==================================================

    if (

    text.includes(
        "report analysis"
    ) ||

    text.includes(
        "analyze report"
    ) ||

    text.includes(
        "health analysis"
    ) ||

    text.includes(
        "analyze health"
    )
    ) {

    const result =
        await patientTool({

        action:
            "GET_ANALYSIS",

        token
        });

    return res.json({

        type: "analysis",

        reply:
        result.data
    });
    }

    // ==================================================
    // AI FALLBACK
    // ==================================================

    const completion =
    await openai.chat.completions.create({

        model:
        "llama-3.3-70b-versatile",

        messages: [
        {
            role: "system",

            content:
            "You are SwasthVault patient assistant."
        },
        {
            role: "user",

            content: text
        }
        ]
    });

    return res.json({

    type: "ai",

    reply:
        completion
        .choices[0]
        .message.content
    });

} catch (err) {

    console.error(
    "PATIENT CHAT ERROR:",
    err
    );

    return res.json({

    type: "error",

    reply:
        "⚠️ Patient chat error"
    });
}
};