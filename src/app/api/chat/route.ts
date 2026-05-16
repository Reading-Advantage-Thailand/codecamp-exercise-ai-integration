import { streamText } from "ai";
import { openai } from "@ai-sdk/openai";
import { systemPrompt } from "@/lib/system-prompt";

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: openai("gpt-4o-mini"),
    system: systemPrompt,
    messages,
  });

  return result.toDataStreamResponse();
}
