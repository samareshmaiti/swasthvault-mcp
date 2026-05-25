import OpenAI from "openai";

import { ENV }
  from "./environments";

export const openai =
  new OpenAI({

    apiKey:ENV.open_api_key,
    baseURL: "https://api.groq.com/openai/v1"
  });