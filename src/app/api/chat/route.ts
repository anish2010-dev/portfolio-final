import { personalInfo, experiences, projects, skillCategories, certifications, stats } from "@/data/portfolio";

// Build a comprehensive context string from portfolio data
function buildPortfolioContext(): string {
  const about = personalInfo.aboutEN.join(" ");
  const expText = experiences
    .map(
      (e) =>
        `- ${e.titleEN} at ${e.company} (${e.duration}): ${e.highlightsEN.join(", ")}`
    )
    .join("\n");
  const projText = projects
    .map(
      (p) =>
        `- ${p.titleEN}: ${p.descEN} | Tech: ${p.tech.join(", ")} | Features: ${p.featuresEN.join(", ")}`
    )
    .join("\n");
  const skillText = skillCategories
    .map(
      (cat) =>
        `- ${cat.nameEN}: ${cat.skills.map((s) => `${s.name} (${s.level}%)`).join(", ")}`
    )
    .join("\n");
  const certText = certifications
    .map((c) => `- ${c.titleEN} from ${c.issuer}`)
    .join("\n");
  const statsText = stats
    .map((s) => `${s.labelEN}: ${s.valueEN}`)
    .join(", ");

  return `You are Anish's AI assistant on his portfolio website. Answer questions about Anish based ONLY on the following information. Be concise, friendly, and helpful. If asked something not covered, politely say you only know about Anish's professional profile.

=== ABOUT ===
Name: ${personalInfo.nameEN}
Email: ${personalInfo.email}
Location: ${personalInfo.location}
LinkedIn: ${personalInfo.linkedin}
GitHub: ${personalInfo.github}
Graduation Year: ${personalInfo.graduation}
Bio: ${about}
Stats: ${statsText}

=== EXPERIENCE ===
${expText}

=== PROJECTS ===
${projText}

=== SKILLS ===
${skillText}

=== CERTIFICATIONS ===
${certText}`;
}

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const { message } = await request.json();

    if (!message || typeof message !== "string") {
      return Response.json({ error: "Message is required" }, { status: 400 });
    }

    const apiKey = process.env.NVIDIA_API_KEY;
    if (!apiKey) {
      return Response.json(
        { error: "API key not configured" },
        { status: 500 }
      );
    }

    const systemPrompt = buildPortfolioContext();

    const response = await fetch(
      "https://integrate.api.nvidia.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "meta/llama-3.1-8b-instruct",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: message },
          ],
          temperature: 0.5,
          top_p: 0.7,
          max_tokens: 512,
          stream: true,
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("NVIDIA API error:", response.status, errorText);
      return Response.json(
        { error: "AI service unavailable" },
        { status: 502 }
      );
    }

    // Stream the response back to the client
    const encoder = new TextEncoder();
    const decoder = new TextDecoder();

    const stream = new ReadableStream({
      async start(controller) {
        const reader = response.body?.getReader();
        if (!reader) {
          controller.close();
          return;
        }

        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            const chunk = decoder.decode(value, { stream: true });
            const lines = chunk.split("\n").filter((line) => line.trim() !== "");

            for (const line of lines) {
              if (line.startsWith("data: ")) {
                const data = line.slice(6);
                if (data === "[DONE]") {
                  controller.enqueue(encoder.encode("data: [DONE]\n\n"));
                  continue;
                }
                try {
                  const parsed = JSON.parse(data);
                  const content = parsed.choices?.[0]?.delta?.content;
                  if (content) {
                    controller.enqueue(
                      encoder.encode(`data: ${JSON.stringify({ content })}\n\n`)
                    );
                  }
                } catch {
                  // Skip malformed JSON
                }
              }
            }
          }
        } catch (err) {
          console.error("Stream error:", err);
        } finally {
          controller.close();
          reader.releaseLock();
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
