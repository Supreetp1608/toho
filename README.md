# Document Summarizer

A Next.js application that allows users to upload documents and get AI-generated summaries using OpenAI.

## Features

- Upload PDF, DOCX, and TXT files
- AI-powered document summarization using OpenAI
- Document storage in MongoDB
- View document history with summaries
- Responsive design with TailwindCSS

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables in `.env.local`:
```
MONGODB_URI=mongodb://localhost:27017/document-summarizer
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_API_URL=https://api.openai.com/v1
```

3. Make sure MongoDB is running locally or update the connection string

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Supported File Types

- PDF (.pdf)
- Word Documents (.docx)
- Text Files (.txt)

## Tech Stack

- Next.js 14 with App Router
- TypeScript
- TailwindCSS
- MongoDB
- OpenAI API
- PDF parsing with pdf-parse
- DOCX parsing with mammoth