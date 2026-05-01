# SEEKER v1 Complete Site

This is a complete Next.js/Vercel-ready SEEKER site.

## Pages included

- `/` Landing page
- `/minds` Meet the Minds
- `/room` Room preview
- `/login` MVP login
- `/home` User room
- `/chat` GPT chat page
- `/pricing` Pricing
- `/success` Waitlist success
- `/api/chat` OpenAI backend route

## Setup

1. Install dependencies:

```bash
npm install
```

2. Run locally:

```bash
npm run dev
```

3. Add your OpenAI key to `.env.local` locally:

```bash
OPENAI_API_KEY=your_key_here
```

4. On Vercel, add the same environment variable:

```bash
OPENAI_API_KEY=your_key_here
```

5. Deploy.

If you do not add an OpenAI key, the site still runs with fallback responses.
The MVP login uses localStorage for speed. Real auth/payment should come after validation.
