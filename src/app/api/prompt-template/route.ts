import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { DEFAULT_PROMPT_TEMPLATE } from "@/lib/constants";

export async function GET() {
  const { data, error } = await supabase
    .from("prompt_templates")
    .select("*")
    .eq("name", "default")
    .single();

  if (error || !data) {
    return NextResponse.json({
      id: "local",
      name: "default",
      template: DEFAULT_PROMPT_TEMPLATE,
      updated_at: new Date().toISOString(),
    });
  }

  return NextResponse.json(data);
}

export async function PUT(request: NextRequest) {
  try {
    const { template } = await request.json();

    if (!template) {
      return NextResponse.json({ error: "template is required" }, { status: 400 });
    }

    const { data: existing } = await supabase
      .from("prompt_templates")
      .select("id")
      .eq("name", "default")
      .single();

    if (existing) {
      const { data, error } = await supabase
        .from("prompt_templates")
        .update({ template, updated_at: new Date().toISOString() })
        .eq("name", "default")
        .select()
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
      return NextResponse.json(data);
    } else {
      const { data, error } = await supabase
        .from("prompt_templates")
        .insert({ name: "default", template })
        .select()
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
      return NextResponse.json(data);
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update template";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
