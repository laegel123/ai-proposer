import * as cheerio from "cheerio";

export async function scrapeUrl(url: string): Promise<{ content: string; title: string }> {
  const response = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    },
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch URL: ${response.status}`);
  }

  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("text/html")) {
    throw new Error("URL does not point to an HTML page");
  }

  const html = await response.text();
  const $ = cheerio.load(html);

  // Remove non-content elements
  $("script, style, nav, footer, header, iframe, noscript, svg").remove();

  // Try to get main content area first
  let content = "";
  const mainSelectors = ["main", "article", '[role="main"]', ".content", "#content"];

  for (const selector of mainSelectors) {
    const el = $(selector);
    if (el.length && el.text().trim().length > 100) {
      content = el.text();
      break;
    }
  }

  // Fallback to body
  if (!content) {
    content = $("body").text();
  }

  // Clean up whitespace
  content = content
    .replace(/\s+/g, " ")
    .replace(/\n\s*\n/g, "\n")
    .trim();

  // Truncate to ~80k characters
  if (content.length > 80000) {
    content = content.substring(0, 80000) + "...";
  }

  const title = $("title").text().trim() || $("h1").first().text().trim() || "Untitled";

  return { content, title };
}
