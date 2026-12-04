# Adarsh Kasaudhan — AI Engineer Portfolio


An interactive macOS-inspired portfolio built with Next.js, showcasing Adarsh's AI engineering experience, projects, and skills.

URL - https://aiengineerportfolio-phi.vercel.app/
## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The portfolio and resume work without API credentials. To enable the optional portfolio chat assistant, copy `.env.example` to `.env.local` and add a Groq API key:

```env
GROQ_API_KEY=your_groq_api_key
```

## Personal assets

The profile image and gallery currently use placeholders. Add personal photos when ready. The resume is served from `public/files/resume.pdf`.

## Deploy

Deploy to Vercel or another Next.js-compatible host. Configure `GROQ_API_KEY` in the hosting provider's environment settings to enable the chat assistant.
