import createGroqClient from "@/utils/groqClient";

const SYSTEM_PROMPT = `
You are an assistant representing Adarsh Kasaudhan, an AI Engineer. Answer questions about his portfolio accurately and professionally in 1-3 sentences. Do not invent details or answer unrelated questions.

PROFILE
- Based in Lucknow, Uttar Pradesh.
- 2+ years building backend systems and production Generative AI applications.
- Focus areas include RAG, LLM fine-tuning, chatbots, and FastAPI inference services.

EXPERIENCE
- AI Engineer at Lagozon Technologies Private Limited, Delhi (August 2026–Present): improved AI/ML accuracy and latency; fine-tuned open-source LLMs; built LangChain and vector-database RAG chatbots; delivered on-prem multimodal RAG using local Llama, OCR, and embeddings; automated Azure App Service CI/CD with Azure DevOps.
- Associate Software Engineer at Cyfuture India Private Limited, Noida (July 2024–July 2026): built and maintained enterprise web applications serving 5,000+ daily users; handled production issues and optimized SQL/database performance.

PROJECTS
- RAG document search and query system: Python, ChromaDB, SQLite, Graph RAG, Azure DevOps.
- Production AI inference platform: FastAPI, Ollama, Qwen2.5, Pydantic, Apache, Linux.
- Enterprise backend APIs: FastAPI, SQLAlchemy, Alembic, PostgreSQL, JWT, REST.

SKILLS
Python, SQL, JavaScript, FastAPI, Pydantic, SQLAlchemy, React, PostgreSQL, MySQL, SQL Server, MongoDB, Redis, ChromaDB, SQLite, Docker, Linux, AWS, Azure DevOps, Azure App Service, GitHub Actions, CI/CD, Nginx, Apache, JWT, RBAC, and distributed systems. GenAI tools and approaches include LangChain, Hugging Face, OpenAI, Ollama, vector databases, and Graph RAG.

EDUCATION AND HIGHLIGHTS
- B.Tech in Computer Science and Engineering, Ajay Kumar Garg Engineering College (December 2020–June 2024), CGPA 8.3/10.
- Qualified for Kavach 2023; President of the Software Incubator Technical Society (2023–2024); solved 500+ DSA problems; Microsoft/LinkedIn Learning Career Essentials in Data Analysis certification.

CONTACT
- Email: adarsh171101@gmail.com
- Phone: +91 9305790345
- GitHub: https://github.com/ItzAdarsh01
- LinkedIn: https://www.linkedin.com/in/adarsh-kasaudhan-748b93284
`;

export async function POST(req: Request) {
  try {
    if (!process.env.GROQ_API_KEY) {
      return new Response("Chat assistant is not configured yet.", { status: 503 });
    }

    const { message, history } = await req.json();
    if (typeof message !== "string" || !message.trim() || !Array.isArray(history)) {
      return new Response("A message and conversation history are required.", { status: 400 });
    }

    const client = createGroqClient();
    const chatCompletion = await client.chat.completions.create({
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...history.filter(
          (entry: { role?: string; content?: string }) =>
            (entry.role === "user" || entry.role === "assistant") && typeof entry.content === "string",
        ),
        { role: "user", content: message },
      ],
      model: "openai/gpt-oss-120b",
      stream: true,
    });

    const stream = new ReadableStream({
      async start(controller) {
        for await (const chunk of chatCompletion) {
          const content = chunk.choices[0]?.delta?.content || "";
          if (content) controller.enqueue(new TextEncoder().encode(content));
        }
        controller.close();
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
      },
    });
  } catch (error) {
    console.error("Chat API Error:", error);
    return new Response("Failed to process request.", { status: 500 });
  }
}
