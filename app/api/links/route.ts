// app/api/links/route.ts
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { links } from "@/db/schema";
import { eq } from "drizzle-orm";
import { generateCode } from "@/lib/utils";
import { createLinkSchema } from "@/lib/validations";

export async function GET() {
  try {
    const allLinks = await db.select().from(links).orderBy(links.createdAt);
    return NextResponse.json({ success: true, data: allLinks });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch links" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const validationResult = createLinkSchema.safeParse(body);

    if (!validationResult.success) {
      const errorMessage =
        validationResult.error.errors[0]?.message || "Invalid input";
      return NextResponse.json(
        { success: false, error: errorMessage },
        { status: 400 }
      );
    }

    const { url, customCode } = validationResult.data;

    let code = customCode?.trim();

    // Check if the original URL already exists
    const existingUrl = await db
      .select()
      .from(links)
      .where(eq(links.originalUrl, url));

    if (existingUrl.length > 0) {
      // Get base URL from request for the existing link
      const baseUrl = `${request.nextUrl.protocol}//${request.nextUrl.host}`;
      const existingLink = `${baseUrl}/${existingUrl[0].code}`;

      return NextResponse.json(
        {
          success: false,
          error: "This URL has already been shortened",
          existingLink: existingLink,
        },
        { status: 409 }
      );
    }

    if (code) {
      // Check if custom code already exists
      const existingCode = await db
        .select()
        .from(links)
        .where(eq(links.code, code));

      if (existingCode.length > 0) {
        return NextResponse.json(
          { success: false, error: "This custom code is already in use" },
          { status: 409 }
        );
      }
    } else {
      // Generate unique code
      code = generateCode();
      let exists = true;
      let attempts = 0;

      while (exists && attempts < 10) {
        const existing = await db
          .select()
          .from(links)
          .where(eq(links.code, code));
        exists = existing.length > 0;
        if (exists) {
          code = generateCode();
          attempts++;
        }
      }

      if (attempts === 10) {
        return NextResponse.json(
          {
            success: false,
            error: "Failed to generate unique code. Please try again.",
          },
          { status: 500 }
        );
      }
    }

    const newLink = await db
      .insert(links)
      .values({
        code,
        originalUrl: url,
        clicks: 0,
        lastClicked: null,
      })
      .returning();

    return NextResponse.json({ success: true, data: newLink[0] });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, error: "Failed to create link" },
      { status: 500 }
    );
  }
}
