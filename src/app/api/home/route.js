import db from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {

    const [featured] = await db.query(
      "SELECT * FROM books WHERE is_featured = true LIMIT 1"
    );

    const [trending] = await db.query(
      "SELECT * FROM books ORDER BY created_at DESC LIMIT 6"
    );

    const [latest] = await db.query(
      "SELECT * FROM books ORDER BY created_at DESC LIMIT 6"
    );

    return NextResponse.json({
      featured: featured[0] || null,
      trending,
      latest
    });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}