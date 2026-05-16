// TODO: Implement the chat API route
//
// 1. Import streamText from "ai" and openai from "@ai-sdk/openai"
// 2. Import the system prompt from "@/lib/system-prompt"
// 3. Extract messages from the request body
// 4. Call streamText with the model, system prompt, and messages
// 5. Return the streaming response using toDataStreamResponse()
//
// Example:
//   const result = streamText({ model: openai("gpt-4o-mini"), system, messages });
//   return result.toDataStreamResponse();

export async function POST(req: Request) {
  return new Response("Not implemented", { status: 501 });
}
