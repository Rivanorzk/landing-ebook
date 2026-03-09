import db from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req, { params }) {

  const { id } = params;

  const [chapter] = await db.query(`
    SELECT chapters.title, chapter_content.content
    FROM chapters
    JOIN chapter_content
    ON chapters.id = chapter_content.chapter_id
    WHERE chapters.id = ?
  `,[id]);

  return NextResponse.json(chapter[0]);
}