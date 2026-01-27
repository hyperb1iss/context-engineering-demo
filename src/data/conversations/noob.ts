/**
 * Noob conversation - what NOT to do (for comedic effect)
 */
import type { ConversationMessage } from './types';

/**
 * A hilarious example of BAD prompting practices.
 * Every developer has done at least half of these. We've all been there.
 */
export const noobConversation: ConversationMessage[] = [
  {
    type: 'user',
    content: 'make the app',
  },
  {
    type: 'assistant',
    content: `I'd be happy to help you build an app! To get started, I need some context:

1. What kind of app are you building? (web, mobile, CLI, etc.)
2. What language/framework would you like to use?
3. What should the app do?
4. Do you have an existing codebase I should look at?`,
  },
  {
    type: 'user',
    content: 'you know, THE app. the one i told you about',
  },
  {
    type: 'assistant',
    content: `I don't have any previous context about your app - each conversation starts fresh. Could you describe what you're building? Even a brief summary would help me understand what you need.`,
  },
  {
    type: 'user',
    content: 'ugh fine. its like uber but for dogs. just make it',
  },
  {
    type: 'assistant',
    content: `A dog-walking/transport service app - fun idea! Let me ask a few clarifying questions:

1. Should I start with the mobile app, web dashboard, or backend API?
2. What's your preferred tech stack?
3. Are you starting from scratch or do you have existing code?`,
  },
  {
    type: 'user',
    content: 'idk just pick something. use the good one',
  },
  {
    type: 'tool_use',
    name: 'Glob',
    params: { pattern: '**/*.{ts,js,py,go}', path: '/home/user/projects/dog-app' },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01noob001',
    content: 'No files found matching pattern',
    isError: true,
  },
  {
    type: 'assistant',
    content: `I don't see any existing code. Should I scaffold a new project? I'll need to know:
- Frontend framework (React, Vue, Svelte?)
- Backend (Node, Python, Go?)
- Database preference?`,
  },
  {
    type: 'user',
    content: 'just do react or whatever. and make it pretty!! like that app my friend showed me',
  },
  {
    type: 'assistant',
    content: `I'll set up a React project with a nice UI. I don't know which app your friend showed you, but I can use a modern design system. Let me create a basic structure:`,
  },
  {
    type: 'tool_use',
    name: 'Bash',
    params: {
      command: 'npm create vite@latest dog-uber --template react-ts',
      description: 'Create new Vite React TypeScript project',
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01noob002',
    content: `Scaffolding project in /home/user/projects/dog-uber...

Done. Now run:
  cd dog-uber
  npm install
  npm run dev`,
  },
  {
    type: 'user',
    content: 'no not that framework use the other one',
  },
  {
    type: 'assistant',
    content: `Which framework would you prefer? Some popular options:
- **Next.js** - React with SSR, great for full-stack
- **Remix** - Modern React framework
- **Vue/Nuxt** - Alternative to React ecosystem
- **Svelte/SvelteKit** - Lighter weight, less boilerplate`,
  },
  {
    type: 'user',
    content: 'the one everyone uses. you should know this',
  },
  {
    type: 'assistant',
    content: `Next.js is currently the most popular React framework. Let me set that up instead:`,
  },
  {
    type: 'tool_use',
    name: 'Bash',
    params: {
      command: 'npx create-next-app@latest dog-uber-next --typescript --tailwind --app',
      description: 'Create Next.js app with TypeScript and Tailwind',
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01noob003',
    content: `Creating a new Next.js app in /home/user/projects/dog-uber-next.

Success! Created dog-uber-next at /home/user/projects/dog-uber-next`,
  },
  {
    type: 'user',
    content: 'ok add the login thing',
  },
  {
    type: 'assistant',
    content: `I'll add authentication. What login method do you need?
- Email/password
- Social logins (Google, Apple, Facebook)
- Phone number/SMS
- Magic links

And which auth provider - NextAuth.js, Clerk, Auth0, Supabase Auth?`,
  },
  {
    type: 'user',
    content: 'all of them. and make it secure. also the database',
  },
  {
    type: 'assistant',
    content: `I'll set up NextAuth.js with multiple providers and add a database. For the database, I'll use Prisma with PostgreSQL - a solid choice for this kind of app.`,
  },
  {
    type: 'tool_use',
    name: 'Bash',
    params: {
      command:
        'cd /home/user/projects/dog-uber-next && npm install next-auth @prisma/client && npx prisma init',
      description: 'Install NextAuth and Prisma',
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01noob004',
    content: `added 24 packages in 3s

✔ Your Prisma schema was created at prisma/schema.prisma

Next steps:
1. Set the DATABASE_URL in the .env file
2. Run prisma db push to push the schema`,
  },
  {
    type: 'user',
    content: 'it doesnt work',
  },
  {
    type: 'assistant',
    content: `Could you share more details about what's not working?
- What error message are you seeing?
- What command did you run?
- What did you expect to happen?`,
  },
  {
    type: 'user',
    content: 'theres an error. fix it',
  },
  {
    type: 'assistant',
    content: `I can't see your screen or terminal. Could you paste the error message here? That will help me diagnose the issue.`,
  },
  {
    type: 'user',
    content: 'idk something about env. this is taking forever btw',
  },
  {
    type: 'assistant',
    content: `Ah, you likely need to set up your environment variables. The DATABASE_URL needs to be configured in your .env file. Let me check:`,
  },
  {
    type: 'tool_use',
    name: 'Read',
    params: { file_path: '/home/user/projects/dog-uber-next/.env' },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01noob005',
    content: `DATABASE_URL="postgresql://johndoe:randompassword@localhost:5432/mydb?schema=public"`,
  },
  {
    type: 'assistant',
    content: `The .env file has a placeholder DATABASE_URL. You'll need to either:
1. Set up a local PostgreSQL database, or
2. Use a cloud database (Supabase, Neon, PlanetScale)

Which would you prefer?`,
  },
  {
    type: 'user',
    content: 'just make it work locally. also i changed my mind i want it to be for cats not dogs',
  },
  {
    type: 'assistant',
    content: `Got it - cat transport app now! I'll update the naming and set up a local database. Do you have PostgreSQL installed locally, or should I use SQLite for development?`,
  },
  {
    type: 'user',
    content:
      'why are you asking so many questions just build it. my friend said claude can build entire apps in like 5 minutes',
  },
  {
    type: 'assistant',
    content: `I want to build you something that actually works for your needs, which requires understanding what those needs are.

Let me make some reasonable defaults and proceed:
- SQLite for local dev (no setup required)
- Email + Google login
- Basic cat/owner/ride data models

Does that work for you?`,
  },
  {
    type: 'user',
    content: 'fine whatever. also add AI to it',
  },
  {
    type: 'assistant',
    content: `What AI features did you have in mind?
- Cat breed detection from photos?
- Smart ride matching/routing?
- Chatbot for customer support?
- Something else?`,
  },
  {
    type: 'user',
    content:
      'all of it. make it use gpt. actually no use claude. wait can it use both? make it use the best one',
  },
  {
    type: 'tool_use',
    name: 'Write',
    params: {
      file_path: '/home/user/projects/dog-uber-next/REQUIREMENTS.md',
      content: `# Cat-Uber Requirements (Best Effort Interpretation)

## Overview
- Uber-like app but for cats (previously dogs)
- Should "look nice" (design TBD)
- Needs to "just work"

## Features Requested
- [ ] Authentication - "all of them"
- [ ] Database - "the database"
- [ ] AI features - "all of it"
- [ ] LLM integration - "use the best one"

## Open Questions
1. What does a ride look like?
2. What's the business model?
3. Who are the users?
4. Mobile app or web only?

## Notes
- Requirements gathered through conversation
- Many assumptions made due to limited context`,
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01noob006',
    content: 'File written successfully',
  },
  {
    type: 'assistant',
    content: `I've created a requirements doc to capture what we've discussed. I'd strongly recommend we align on these open questions before building more.`,
  },
  {
    type: 'user',
    content: 'i said build it not write documents. you keep stalling. just MAKE. THE. APP.',
  },
  {
    type: 'assistant',
    content: `Alright, building with the defaults. Here we go:`,
  },
  {
    type: 'tool_use',
    name: 'Write',
    params: {
      file_path: '/home/user/projects/dog-uber-next/prisma/schema.prisma',
      content: `datasource db {
  provider = "sqlite"
  url      = "file:./dev.db"
}

model User {
  id    String @id @default(cuid())
  email String @unique
  name  String?
  cats  Cat[]
}

model Cat {
  id      String @id @default(cuid())
  name    String
  breed   String?
  owner   User   @relation(fields: [ownerId], references: [id])
  ownerId String
}`,
    },
  },
  {
    type: 'tool_result',
    toolUseId: 'toolu_01noob007',
    content: 'File written successfully',
  },
  {
    type: 'user',
    content:
      'wait i want it to be a website not an app. and use python instead. actually forget it this is useless',
  },
];
