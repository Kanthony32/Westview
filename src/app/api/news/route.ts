import { getContentItems } from "@/lib/content";
import { NextResponse } from "next/server";

export async function GET() {
  const news = getContentItems("news").map((n) => ({
    slug: n.slug,
    title: n.title,
    summary: n.summary,
    tags: n.tags,
    publishedDate: n.publishedDate || null,
  }));
  return NextResponse.json(news);
}
