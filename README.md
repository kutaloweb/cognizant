# AI Chat #

## Features ##

- Auto-resizing prompt input + submit button
- Chat-style message bubbles with live responses from OpenAI
- Loading indicators and friendly error handling
- Persistent chat history using localStorage
- One-click option to clear all messages

## Tech Stack ##

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- OpenAI API

## Prerequisites ##

- Node.js 22+
- An OpenAI API key (https://platform.openai.com/api-keys)

## Setup ##

`nvm use 22`

`npm install`

Start the local API proxy (Terminal 1):

`npm run server`

Start the Vite app (Terminal 2):

`npm run dev`

## Notes ##

- API keys and chat history are stored locally in the browser
- Requests go through a local proxy to avoid CORS in development
- No external storage is involved
