import { NextRequest, NextResponse } from "next/server";

import { qrRedirects, type QrSlug } from "@/lib/site";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export async function GET(request: NextRequest, context: RouteContext) {
  const { slug } = await context.params;
  const key = slug.toLowerCase() as QrSlug;

  if (!(key in qrRedirects)) {
    return NextResponse.json({ error: "Unknown QR route" }, { status: 404 });
  }

  const destination = qrRedirects[key];
  const targetUrl = destination.startsWith("http")
    ? destination
    : new URL(destination, request.url).toString();

  return NextResponse.redirect(targetUrl, 307);
}
