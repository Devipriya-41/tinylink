// app/[code]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { links } from "@/db/schema";
import { eq } from "drizzle-orm";

interface RouteParams {
  params: Promise<{ code: string }>; 
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { code } = await params;
    const link = await db.select().from(links).where(eq(links.code, code));

    if (link.length === 0) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    await db
      .update(links)
      .set({
        clicks: (link[0].clicks || 0) + 1,
        lastClicked: new Date(),
      })
      .where(eq(links.code, code));

    return NextResponse.redirect(link[0].originalUrl, 302);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Redirect failed" }, { status: 500 });
  }
}
