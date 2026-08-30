# Sift

**Read less. Understand more.**

Sift turns an article URL or pasted article text into a clear, structured editorial summary. The product intentionally has one workflow: paste, summarize, understand.

## Features

- URL extraction or direct article text input
- Structured summaries with a TL;DR, key points, and readable paragraphs
- Source-only OpenAI prompting designed to prevent unsupported claims
- Responsive light and dark themes
- Copy and new-summary actions
- URL redirect, response-size, timeout, and SSRF safeguards

## Stack

- Next.js 16 and React 19
- TypeScript
- Tailwind CSS 4
- Local shadcn-style UI primitives
- OpenAI Chat Completions API with strict JSON Schema output
- Cheerio for article extraction

## Setup

Install dependencies:

```bash
npm install
```

Create `.env.local` in the project root:

```env
OPENAI_API_KEY=your_openai_api_key
# Optional; defaults to gpt-4o-mini
OPENAI_MODEL=gpt-4o-mini
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## API

### `POST /api/summarize`

Request:

```json
{
  "input": "https://example.com/article"
}
```

`input` can also contain pasted article text.

Response:

```json
{
  "summary": {
    "title": "Article title",
    "source": "example.com",
    "readingTime": 5,
    "tldr": "The article's central idea.",
    "keyPoints": ["First point", "Second point", "Third point"],
    "summary": ["First summary paragraph.", "Second summary paragraph."]
  }
}
```

## Validation

```bash
npm run lint
npm run build
```
