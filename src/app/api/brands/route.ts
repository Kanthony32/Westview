import { getContentItems } from "@/lib/content";
import { NextResponse } from "next/server";

export async function GET() {
  const brands = getContentItems("brands").map((b) => ({
    slug: b.slug,
    title: b.title,
    summary: b.summary,
    tags: b.tags,
  }));
  return NextResponse.json(brands);
}
