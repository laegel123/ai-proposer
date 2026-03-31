import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET() {
  const { data, error } = await supabase
    .from("proposals")
    .select("id, title, source_url, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { source_url, scraped_content, prompt_used, generated_proposal, title } = body;

    const { data, error } = await supabase
      .from("proposals")
      .insert({ source_url, scraped_content, prompt_used, generated_proposal, title })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(data);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to save proposal";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
