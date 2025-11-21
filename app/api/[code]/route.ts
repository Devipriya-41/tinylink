// app/api/[code]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { links } from '@/db/schema';
import { eq } from 'drizzle-orm';

interface RouteParams {
  params: Promise<{ code: string }>;
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    // Await the params Promise
    const { code } = await params;
    
    if (!code) {
      return NextResponse.json(
        { error: 'Code parameter is required' },
        { status: 400 }
      );
    }

    // Find the link in the database
    const linkResults = await db.select().from(links).where(eq(links.code, code));

    if (linkResults.length === 0) {
      return NextResponse.json(
        { error: 'Link not found' },
        { status: 404 }
      );
    }

    const link = linkResults[0];

    // Validate the original URL
    if (!link.originalUrl) {
      return NextResponse.json(
        { error: 'Invalid link configuration' },
        { status: 500 }
      );
    }

    // Update click count and last clicked timestamp
    try {
      await db.update(links)
        .set({ 
          clicks: (link.clicks || 0) + 1,
          lastClicked: new Date()
        })
        .where(eq(links.code, code));
    } catch (updateError) {
      console.error('Error updating click count:', updateError);
      // Don't fail the redirect if the update fails, just log it
    }

    // Perform the redirect (HTTP 302)
    return NextResponse.redirect(link.originalUrl, 302);
    
  } catch (error) {
    console.error('Redirect error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}