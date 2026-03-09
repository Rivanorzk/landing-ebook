import db from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {

  const [books] = await db.query(
    "SELECT * FROM books ORDER BY created_at DESC"
  );

  return NextResponse.json(books);
}

export async function POST(req) {

  const body = await req.json();

  const { title, author, cover, description } = body;

  await db.query(
    "INSERT INTO books (title, author, cover, description) VALUES (?,?,?,?)",
    [title,author,cover,description]
  );

  return NextResponse.json({message:"success"});
}