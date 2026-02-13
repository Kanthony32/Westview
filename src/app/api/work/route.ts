import { getContentItems } from "@/lib/content";
import { NextResponse } from "next/server";

export async function GET() {
  const work = getContentItems("work").map((w) => ({
    slug: w.slug,
    title: w.title,
    summary: w.summary,
    tags: w.tags,
    brandTag: w.brandTag || null,
  }));
  return NextResponse.json(work);
}
