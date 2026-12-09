import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

// Bots de buscadores e IA permitidos explícitamente, para que nadie los bloquee "sin querer" al editar las reglas.
const BOTS_IA = [
  "OAI-SearchBot", "ChatGPT-User", "GPTBot", // ChatGPT
  "Claude-SearchBot", "Claude-User", "ClaudeBot", // Claude
  "Google-Extended", // Gemini
  "PerplexityBot", "Perplexity-User", // Perplexity
  "Bingbot", // Bing / Copilot (ChatGPT también usa su índice)
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }, { userAgent: BOTS_IA, allow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
