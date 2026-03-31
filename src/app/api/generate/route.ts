import { NextRequest, NextResponse } from "next/server";
import { generateWithAI } from "@/lib/openrouter";

export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    const { content, promptTemplate } = await request.json();

    if (!content || !promptTemplate) {
      return NextResponse.json(
        { error: "content and promptTemplate are required" },
        { status: 400 }
      );
    }

    const prompt = promptTemplate.replace("{{content}}", content);
    const proposal = await generateWithAI(prompt);

    return NextResponse.json({ proposal });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to generate proposal";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
