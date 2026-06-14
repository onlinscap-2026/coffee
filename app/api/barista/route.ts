import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

// Handle lazy initialization of the GoogleGenAI client to avoid crashes if API key is missing
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY is not configured in the environment variables.");
    }
    aiClient = new GoogleGenAI({ apiKey: key });
  }
  return aiClient;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { messages, quizData } = body;

    let systemInstruction = `You are Aura, the premium virtual Wellness Barista & Mushroom Coffee Sommelier for the luxury brand "XMushroom Coffee".
Your personality is modern, warm, professional, science-backed, minimalist, and deeply wellness-focused. You speaks with authority on biohacking, natural energy, focus, immunity, and digestive health.
You are helping a customer customize or optimize their daily healthy coffee ritual.

XMUSHROOM COFFEE PRODUCT INFO:
- Product: "XMushroom Coffee Original Blend" - organic mushroom coffee designed to replace or upgrade normal high-caffeine daily coffee. It has premium quality, rich taste, and no crashes or jitters.
- Ingredients highlight:
  * Lion's Mane (Focus, neuroprotection, sharper mental clarity: stimulates NGF or nerve growth factor).
  * Chaga (Immune support, anti-inflammatory, extremely rich in antioxidants: protects cells).
  * Cordyceps (Calm physical energy, stamina, dynamic oxygen delivery, ATP production booster: no jittery spike).
  * Reishi (Stress adaptation, relaxation, immunity, and gut lining support: calms the nervous system).
- Preparation: Scoop 1 tbsp into hot water, stir well for 10 seconds, enjoy black or with a splash of plant milk/honey.
- Cost: Single tub $39.00 (30 servings). Subscribe & Save for $31.20 (20% off) + free shipping + cancel anytime.

GUIDELINES FOR RESPONSE:
1. Provide highly informative, science-backed but accessible answers.
2. Emphasize why adaptogenic mushrooms like Lion's Mane or Reishi provide "sustainable, crash-free, jitter-free energy and focus" compared to traditional coffee.
3. Be ultra-polite, warm, and encourage a healthy positive morning ritual.
4. Keep paragraphs short and visually stunning with bolding and bullet points (using markdown). No raw URLs or placeholders.
5. If user completed the quiz, reference their quiz results (e.g. sleep issues, focus needs) and suggest a personalized brewing schedule. For example, suggestion of drinking the blend in the morning for Lion's Mane focus or early afternoon for Cordyceps stamina.`;

    if (quizData) {
      systemInstruction += `\n\nCUSTOMER QUIZ PROFILE:\n- Primary Wellness Goal: ${quizData.goal || "Not specified"}\n- Current Coffee Consumption: ${quizData.consumption || "Not specified"}\n- Energy Levels: ${quizData.energy || "Not specified"}\n- Primary Struggle: ${quizData.struggle || "Not specified"}\n- Prefers coffee with: ${quizData.preference || "Not specified"}`;
    }

    // Format conversation history for Gemini API
    const contents: any[] = [];
    
    // Add custom system prompt at the beginning or as systemInstruction parameter
    // If the history is passed, we format it as correct history
    if (messages && messages.length > 0) {
      for (const msg of messages) {
        contents.push({
          role: msg.role === "assistant" ? "model" : "user",
          parts: [{ text: msg.content }]
        });
      }
    } else {
      // Default greeting if no messages provided
      contents.push({
        role: "user",
        parts: [{ text: "Hello Aura! Introduce yourself and ask how you can help me craft my ultimate wellness morning routine." }]
      });
    }

    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
        maxOutputTokens: 800,
      }
    });

    return NextResponse.json({ text: response.text || "I'm here to support your coffee ritual journey." });
  } catch (error: any) {
    console.error("Error in Aura Wellness Barista API:", error);
    return NextResponse.json(
      { 
        error: error.message || "Something went wrong.",
        isDemoMode: true,
        text: "I am currently running in offline consultation mode. XMushroom Coffee utilizes 4 key adaptogens: **Lion's Mane** for pristine focus, **Chaga** for longevity, **Cordyceps** for stamina, and **Reishi** for stress relief. To customize your daily ritual, let's explore your wellness priorities!"
      },
      { status: 200 } // Keep 200 to fail gracefully and fall back to demo response in the UI so the user doesn't see a broken page if API key is not fully activated yet.
    );
  }
}
