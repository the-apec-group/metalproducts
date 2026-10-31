// app/robots.txt/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  const content = `# robots.txt for Metal Products Company (https://www.metalproductsusa.com)
User-agent: *
Allow: /
Allow: /llms.txt
Allow: /llms-full.txt
Allow: /api/llm
Allow: /api/llm/about
Allow: /api/llm/products
Allow: /pdfs/
Disallow: /_next/static/media/*.map

# AI & Generative Search Crawlers (Explicitly Allowed for GEO / RAG Indexing)
User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-Web
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: Amazonbot
Allow: /

User-agent: CCBot
Allow: /

Sitemap: https://www.metalproductsusa.com/sitemap.xml
`;

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
