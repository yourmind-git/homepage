import { buildLlmsTxt } from "@/lib/seo/llms";
import { isPublicProduction } from "@/lib/site";

export function GET() {
  if (!isPublicProduction()) {
    return new Response("Not found", { status: 404 });
  }

  return new Response(buildLlmsTxt(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
