import { NextResponse } from "next/server";
import { TEMPLATE_LIBRARY } from "@/lib/templates";

export async function GET() {
  return NextResponse.json({
    ok: true,
    templates: TEMPLATE_LIBRARY
  });
}
