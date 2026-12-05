import { getQA } from "@/lib/content";
import { z } from "zod";
import type { NextApiRequest, NextApiResponse } from "next";

const schema = z.object({ question: z.string().trim().min(1).max(300), previousSource: z.string().max(32).optional() });

export default async function portfolioChat(request: NextApiRequest, res: NextApiResponse) {
  if (request.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).end();
  }
  const input = schema.safeParse(request.body);
  if (!input.success) return res.status(400).json({ error: "Invalid question" });
  if (!process.env.PORTFOLIO_AI_KEY) return res.json({ answer: null });
  const notes = getQA().filter(entry => !entry.draft).map(({ id, question, answer }) => ({ id, question, answer }));
  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST", signal: AbortSignal.timeout(12000),
      headers: { Authorization: `Bearer ${process.env.PORTFOLIO_AI_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.PORTFOLIO_AI_MODEL || "gpt-4o-mini", max_tokens: 220,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: "Answer about Jagan in third person using only these notes. Use previousSource for follow-ups. Return JSON with answer and sourceId. If unsupported return both as null. Notes: " + JSON.stringify(notes) },
          { role: "user", content: JSON.stringify(input.data) },
        ],
      }),
    });
    if (response.ok) {
      const payload = await response.json();
      const result = JSON.parse(payload.choices[0].message.content);
      if (typeof result.answer === "string" && notes.some(note => note.id === result.sourceId))
        return res.json({ answer: result.answer, sourceId: result.sourceId });
    }
  } catch { /* The client can answer from its local notes if the provider is unavailable. */ }
  return res.json({ answer: null });
}
