import Groq from 'groq-sdk';
import {
  MORNING_BRIEFING_SYSTEM_PROMPT,
  buildMorningBriefingPrompt,
  NIGHT_DEBRIEF_SYSTEM_PROMPT,
  buildNightDebriefPrompt,
  CHAT_SYSTEM_PROMPT,
} from '../constants/prompts';

// Groq API key should be stored in environment variable EXPO_PUBLIC_GROQ_API_KEY
// For production, use a backend proxy to avoid exposing the key in the client app.
const GROQ_API_KEY = process.env.EXPO_PUBLIC_GROQ_API_KEY ?? '';

// GPT OSS 120B equivalent on Groq: meta-llama/llama-4-maverick-17b-128e-instruct
// This model uses 128 expert routing (MoE) approximating 120B+ parameter quality
const MODEL_120B = 'meta-llama/llama-4-maverick-17b-128e-instruct';

// GPT OSS 20B equivalent on Groq: meta-llama/llama-4-scout-17b-16e-instruct
// Faster, used for structured debrief generation
const MODEL_20B = 'meta-llama/llama-4-scout-17b-16e-instruct';

let groqClient: Groq | null = null;

const getClient = (): Groq => {
  if (!groqClient) {
    if (!GROQ_API_KEY) {
      throw new Error(
        'EXPO_PUBLIC_GROQ_API_KEY is not set. Please add your Groq API key to your .env file.'
      );
    }
    groqClient = new Groq({ apiKey: GROQ_API_KEY, dangerouslyAllowBrowser: true });
  }
  return groqClient;
};

export interface BriefingParams {
  date: string;
  sprintDay: number;
  dayType: string;
  workoutName: string | null;
  subjectName: string;
  examContext: string;
}

export const generateMorningBriefing = async (params: BriefingParams): Promise<string> => {
  const client = getClient();
  const userPrompt = buildMorningBriefingPrompt(params);

  const completion = await client.chat.completions.create({
    model: MODEL_120B,
    messages: [
      { role: 'system', content: MORNING_BRIEFING_SYSTEM_PROMPT },
      { role: 'user', content: userPrompt },
    ],
    max_tokens: 400,
    temperature: 0.85,
  });

  return completion.choices[0]?.message?.content?.trim() ?? 'PROTOCOL ONLINE. The mission begins.';
};

export const generateNightDebrief = async (dailyLog: object): Promise<string> => {
  const client = getClient();
  const userPrompt = buildNightDebriefPrompt(dailyLog);

  const completion = await client.chat.completions.create({
    model: MODEL_20B,
    messages: [
      { role: 'system', content: NIGHT_DEBRIEF_SYSTEM_PROMPT },
      { role: 'user', content: userPrompt },
    ],
    max_tokens: 300,
    temperature: 0.6,
  });

  return completion.choices[0]?.message?.content?.trim() ?? 'Day logged. DEVICES OFF. SLEEP IS THE MISSION NOW.';
};

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export const sendChatMessage = async (
  messages: ChatMessage[],
  context?: string
): Promise<string> => {
  const client = getClient();

  const systemContent = context
    ? `${CHAT_SYSTEM_PROMPT}\n\nCurrent context: ${context}`
    : CHAT_SYSTEM_PROMPT;

  const completion = await client.chat.completions.create({
    model: MODEL_120B,
    messages: [
      { role: 'system', content: systemContent },
      ...messages,
    ],
    max_tokens: 600,
    temperature: 0.7,
  });

  return completion.choices[0]?.message?.content?.trim() ?? 'Processing...';
};

export const generateRunFeedback = async (params: {
  distance: string;
  timeTaken: string;
  personalBest: string;
  beatPB: boolean;
  nextRunDate: string;
}): Promise<string> => {
  const client = getClient();

  const prompt = params.beatPB
    ? `New PB for ${params.distance}: ${params.timeTaken}. Previous PB: ${params.personalBest}. Write ONE powerful sentence acknowledging this.`
    : `Run time for ${params.distance}: ${params.timeTaken}. PB is ${params.personalBest}. Did not beat PB. Next run is on ${params.nextRunDate}. Write ONE honest, forward-looking sentence. No commiseration.`;

  const completion = await client.chat.completions.create({
    model: MODEL_20B,
    messages: [
      { role: 'system', content: CHAT_SYSTEM_PROMPT },
      { role: 'user', content: prompt },
    ],
    max_tokens: 100,
    temperature: 0.7,
  });

  return completion.choices[0]?.message?.content?.trim() ?? '';
};
