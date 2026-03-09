import db from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req, { params }) {

  const { bookId } = params;

  const [chapters] = await db.query(
    "SELECT * FROM chapters WHERE book_id = ? ORDER BY chapter_number ASC",
    [bookId]
  );

  return NextResponse.json(chapters);
}