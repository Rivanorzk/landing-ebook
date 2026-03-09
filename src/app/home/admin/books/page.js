"use client";

import { useState } from "react";

export default function AdminBooks() {

  const [title,setTitle] = useState("");
  const [author,setAuthor] = useState("");
  const [cover,setCover] = useState("");
  const [description,setDescription] = useState("");

  const submitBook = async (e) => {
    e.preventDefault();

    await fetch("/api/books",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body: JSON.stringify({
        title,
        author,
        cover,
        description
      })
    });

    alert("Buku berhasil ditambah");
  };

  return (
    <div className="max-w-xl mx-auto p-8">

      <h1 className="text-2xl font-bold mb-6">
        Tambah Buku
      </h1>

      <form onSubmit={submitBook} className="space-y-4">

        <input
          placeholder="Judul"
          className="border p-2 w-full"
          onChange={(e)=>setTitle(e.target.value)}
        />

        <input
          placeholder="Author"
          className="border p-2 w-full"
          onChange={(e)=>setAuthor(e.target.value)}
        />

        <input
          placeholder="Cover URL"
          className="border p-2 w-full"
          onChange={(e)=>setCover(e.target.value)}
        />

        <textarea
          placeholder="Deskripsi"
          className="border p-2 w-full"
          onChange={(e)=>setDescription(e.target.value)}
        />

        <button className="bg-indigo-600 text-white px-6 py-2 rounded">
          Simpan
        </button>

      </form>

    </div>
  );
}