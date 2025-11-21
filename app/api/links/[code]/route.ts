// app/api/links/[code]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { links } from "@/db/schema";
import { eq } from "drizzle-orm";

interface RouteParams {
  params: Promise<{
    code: string;
  }>;
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    // Await the params Promise
    const { code } = await params;
    
    if (!code) {
      return NextResponse.json(
        { success: false, error: "Code parameter is required" },
        { status: 400 }
      );
    }

    const link = await db.select().from(links).where(eq(links.code, code));

    if (link.length === 0) {
      return NextResponse.json(
        { success: false, error: "Link not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: link[0] });
  } catch (error) {
    console.error("Error fetching link:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch link" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    // Await the params Promise
    const { code } = await params;
    
    if (!code) {
      return NextResponse.json(
        { success: false, error: "Code parameter is required" },
        { status: 400 }
      );
    }

    const result = await db
      .delete(links)
      .where(eq(links.code, code))
      .returning();

    if (result.length === 0) {
      return NextResponse.json(
        { success: false, error: "Link not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: result[0] });
  } catch (error) {
    console.error("Error deleting link:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete link" },
      { status: 500 }
    );
  }
}