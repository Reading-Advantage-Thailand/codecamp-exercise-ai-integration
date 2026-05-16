# Codecamp Exercise: AI Integration (AI SDK)

## Learning Objectives

- Use the Vercel AI SDK to create a streaming chat endpoint
- Implement a Route Handler that calls an LLM via `streamText`
- Build a chat UI using the `useChat` React hook
- Handle streaming responses and display them progressively
- Understand system prompts and message history

## Exercise Instructions

### Setup

1. **Fork** this repository and **clone** your fork
2. Run `npm install` to install dependencies
3. Create a `.env.local` file with your API key:
   ```
   OPENAI_API_KEY=your-key-here
   ```
4. Run `npm run dev` to start the development server

### Step 1: Create the Chat Route Handler (`src/app/api/chat/route.ts`)

- Accept a POST request with `{ messages }` in the body
- Use `streamText` from the AI SDK with a system prompt
- Return a streaming response using `toDataStreamResponse()`

### Step 2: Build the Chat UI (`src/app/chat/page.tsx`)

- Use the `useChat` hook from `@ai-sdk/react`
- Display the message history (user and assistant messages)
- Add an input form for sending new messages
- Show a loading indicator while the AI is responding

### Step 3: Add a System Prompt (`src/lib/system-prompt.ts`)

- Export a system prompt string that gives the AI a persona
- Example: "You are a helpful coding tutor who explains concepts simply."

### Step 4: Run Tests

- Run `npm test` to verify your implementations

## Acceptance Criteria

- [ ] Chat route handler streams responses using AI SDK
- [ ] Chat UI displays message history with user and assistant messages
- [ ] Input form sends messages and clears after submission
- [ ] Loading state shown while AI is generating a response
- [ ] System prompt is defined in a separate file and used in the route handler
- [ ] `npm test` passes with all tests green

## File Structure

```
codecamp-exercise-ai-integration/
├── README.md
├── LICENSE
├── .gitignore
├── package.json
├── next.config.ts
├── tsconfig.json
├── src/
│   ├── app/
│   │   ├── layout.tsx                # Root layout (provided)
│   │   ├── page.tsx                  # Home page (provided)
│   │   ├── api/
│   │   │   └── chat/
│   │   │       └── route.ts          # TODO: Chat API endpoint
│   │   └── chat/
│   │       └── page.tsx              # TODO: Chat UI
│   ├── lib/
│   │   └── system-prompt.ts          # TODO: System prompt
│   └── __tests__/
│       └── system-prompt.test.ts     # Tests for system prompt
```

## Commands

```bash
npm install     # Install dependencies
npm run dev     # Start dev server at http://localhost:3000
npm test        # Run all tests
```

## Tips

- Use `streamText({ model: openai('gpt-4o-mini'), messages, system })` for the API route
- The `useChat` hook returns `{ messages, input, handleInputChange, handleSubmit, isLoading }`
- Always set `'use client'` at the top of the chat page component
- If you don't have an API key, the tests will still pass (they mock the API)
